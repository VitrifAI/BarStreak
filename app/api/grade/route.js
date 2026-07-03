// POST /api/grade — grades an answer with YOUR key, via either provider:
//   • OPENROUTER_API_KEY  → OpenRouter (default model: deepseek/deepseek-v4-pro)
//   • ANTHROPIC_API_KEY   → Anthropic API (default model: claude-sonnet-4-6)
// If both are set, OpenRouter wins. GRADER_MODEL overrides the default for
// whichever provider is active. With neither key, POST returns 501 and the
// client falls back to self-grading. Keys live server-side only.

function buildPrompt({ question, modelAnswer, keyPoints, userAnswer, type }) {
  return `You are a strict but fair Philippine Bar examiner grading a ${
    type === "hypo" ? "timed essay answer to a hypothetical" : "recall answer"
  }.

QUESTION:
${question}

MODEL ANSWER (reference):
${modelAnswer}

KEY POINTS (grade against these, roughly equal weight):
${keyPoints.map((k, i) => `${i + 1}. ${k}`).join("\n")}

EXAMINEE'S ANSWER:
${userAnswer}

Scoring rules: award partial credit per key point substantially covered, judging substance over exact wording. A correct conclusion resting on a wrong or missing legal basis caps the score at 40. In "feedback" (2–3 sentences), briefly assess issue-spotting, legal basis, application to the facts, and clarity of writing. In "missed", list the key points NOT substantially covered, copied verbatim from the list above.

Respond with ONLY minified JSON, no markdown fences, exactly this shape:
{"score":<integer 0-100>,"verdict":"correct"|"partial"|"incorrect","feedback":"...","missed":["..."]}`;
}

function parseVerdict(text) {
  const clean = (text || "").replace(/```json|```/g, "").trim();
  let out = null;
  try {
    out = JSON.parse(clean);
  } catch {
    const m = clean.match(/\{[\s\S]*\}/);
    if (m) {
      try { out = JSON.parse(m[0]); } catch { out = null; }
    }
  }
  if (!out || typeof out.score !== "number") return null;
  out.score = Math.max(0, Math.min(100, Math.round(out.score)));
  if (!["correct", "partial", "incorrect"].includes(out.verdict)) {
    out.verdict = out.score >= 75 ? "correct" : out.score >= 45 ? "partial" : "incorrect";
  }
  if (!Array.isArray(out.missed)) out.missed = [];
  if (typeof out.feedback !== "string") out.feedback = "";
  return out;
}

export async function GET() {
  const provider = process.env.OPENROUTER_API_KEY
    ? "openrouter"
    : process.env.ANTHROPIC_API_KEY
    ? "anthropic"
    : null;
  return Response.json({ configured: !!provider, provider });
}

export async function POST(req) {
  const orKey = process.env.OPENROUTER_API_KEY;
  const anKey = process.env.ANTHROPIC_API_KEY;
  if (!orKey && !anKey) return Response.json({ error: "no-key" }, { status: 501 });

  let body;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "bad-json" }, { status: 400 });
  }
  const { question, modelAnswer, keyPoints = [], userAnswer, type } = body || {};
  if (!userAnswer || !userAnswer.trim()) {
    return Response.json({ error: "empty" }, { status: 400 });
  }

  const prompt = buildPrompt({ question, modelAnswer, keyPoints, userAnswer, type });

  try {
    let text = "";

    if (orKey) {
      // OpenRouter — OpenAI-compatible endpoint
      const r = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          authorization: `Bearer ${orKey}`,
          "X-Title": "BarStreak",
        },
        body: JSON.stringify({
          model: process.env.GRADER_MODEL || "deepseek/deepseek-v4-pro",
          max_tokens: 500,
          // rubric grading needs no chain-of-thought; keep replies fast and cheap
          reasoning: { enabled: false },
          messages: [{ role: "user", content: prompt }],
        }),
      });
      if (!r.ok) return Response.json({ error: "upstream", status: r.status }, { status: 502 });
      const data = await r.json();
      const msg = data?.choices?.[0]?.message || {};
      text = msg.content || msg.reasoning || "";
    } else {
      // Anthropic Messages API
      const r = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "x-api-key": anKey,
          "anthropic-version": "2023-06-01",
        },
        body: JSON.stringify({
          model: process.env.GRADER_MODEL || "claude-sonnet-4-6",
          max_tokens: 500,
          messages: [{ role: "user", content: prompt }],
        }),
      });
      if (!r.ok) return Response.json({ error: "upstream", status: r.status }, { status: 502 });
      const data = await r.json();
      text = (data.content || [])
        .filter((b) => b.type === "text")
        .map((b) => b.text)
        .join("\n");
    }

    const out = parseVerdict(text);
    if (!out) return Response.json({ error: "parse" }, { status: 502 });
    return Response.json(out);
  } catch {
    return Response.json({ error: "network" }, { status: 502 });
  }
}
