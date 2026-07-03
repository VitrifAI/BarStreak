# BarStreak ⚖️🔥

**Duolingo for the 2026 Philippine Bar.** One tap serves one question. Spaced repetition
(SM-2-lite) decides what you see; a streak, XP, and mastery bars keep you honest; and an
optional AI examiner grades your ALAC answers against key points using **your own**
Anthropic API key. Built for 15-minute reps between work tasks — the exam's own atomic
unit (20 questions × 12 minutes).

**107 pre-loaded questions** across all six 2026 subjects, weighted like the exam:
Remedial & Ethics 25 · Civil 20 · Commercial & Tax 20 · Political 15 · Labor 12 · Criminal 15.

---

## Features

- **Smart Mix or per-subject drills** — due cards always come first; new cards are drawn
  weighted by exam weight (Remedial appears more often than Criminal, as it should).
- **Two question types** — `recall` (elements, distinctions, enumerations) and `hypo`
  (fact patterns with a visible 12:00 countdown, matching real exam pacing).
- **Grading, two ways** — *Submit for grading* sends your answer to the AI examiner
  (scores 0–100, verdict, feedback on issue-spotting / legal basis / application /
  clarity, and the key points you missed). *Self-grade* reveals the model answer and key
  points and lets you mark Got it / Partial / Missed. If no API key is configured or
  you're offline, the app quietly runs in self-grade mode — nothing breaks.
- **Spaced repetition** — Missed → back in ~10 minutes. Partial → tomorrow.
  Got it → 1d → 3d → growing intervals, capped at 21 days (no point scheduling past
  September).
- **Streak, XP, levels** — any graded answer keeps the day's streak alive; hypos pay
  more XP than recalls; climb from *Freshie* to *Chief Justice*.
- **Two for the road (teaching layer)** — every graded answer feeds you two high-yield
  doctrine bites from the same subject, drawn from a curated bank of ~98 nuggets
  (periods, distinctions, traps, doctrines distilled from the syllabus). Rotation is
  strict LRU: you see every nugget in a subject before any repeats, and the rotation
  state travels with sync exports. Ten reps a day ≈ twenty micro-lessons a day, free.
- **Review log** — every graded rep is captured verbatim (question, your exact answer,
  verdict/score, missed points, time used). Export as Markdown or JSON from the
  **Review log** button. See "Tracking your improvement" below.
- **Mastery bars** — per subject, the share of cards you're holding at ≥7-day intervals.

## Quick start (local)

```bash
npm install
npm run dev        # http://localhost:3000
```

## Deploy to Vercel (~5 minutes)

**Option A — GitHub (recommended, enables auto-deploys):**
1. Push this folder to a new GitHub repo.
2. On [vercel.com](https://vercel.com) → **Add New → Project** → import the repo.
   Vercel auto-detects Next.js; accept the defaults and deploy.
3. Open the app on your phone and **Add to Home Screen** — it behaves like an app.

**Option B — CLI:**
```bash
npm i -g vercel
vercel             # follow the prompts; then `vercel --prod`
```

### Enable AI grading (optional but worth it)

The grader works with **either** provider — set whichever key you have in Vercel →
your project → **Settings → Environment Variables** (all environments), then redeploy:

| Name | Value | Notes |
|---|---|---|
| `OPENROUTER_API_KEY` | `sk-or-v1-…` | From openrouter.ai → Keys. Default model: `deepseek/deepseek-v4-pro`. Takes priority if both keys are set. |
| `ANTHROPIC_API_KEY` | `sk-ant-…` | From console.anthropic.com. Default model: `claude-sonnet-4-6`. |
| `GRADER_MODEL` | e.g. `deepseek/deepseek-v4-flash` | *Optional.* Overrides the default for whichever provider is active. Use OpenRouter slugs with OpenRouter keys, Anthropic names with Anthropic keys. |

For local dev, put the same lines in a `.env.local` file (already gitignored):

```
OPENROUTER_API_KEY=sk-or-v1-...
```

Redeploy after adding. The footer pill flips to **AI grading: on**. Each grade is one
short call (~700 tokens in, ~200 out) — on DeepSeek V4 Pro that's a few hundredths of a
peso; V4 Flash is ~5× cheaper still. A heavy month of drilling costs less than one
coffee on either.

## Tracking your improvement (the Review log)

The log exists so you can audit your *skills*, not just your scores. Every answer is
stored with the question, your verbatim text, the verdict, missed key points, and
seconds used. Tap **Review log → Download .md** every week or two and feed the file to
Claude with a prompt like:

> "Here's my bar-drill answer log. Assess my trajectory across four dimensions:
> (1) issue identification, (2) accuracy of legal basis / jurisprudence cited,
> (3) application of law to facts, (4) clarity and structure of writing (ALAC).
> Show trends over time, my three most persistent weaknesses with examples from my own
> answers, and a drill plan for the coming week."

The `.json` export carries the same data with timestamps if you'd rather chart it.
The log keeps the most recent 1,000 answers on the device.

## Sync across devices

Progress and the log live in the browser's localStorage — **per device by design** (no
account, no server, no data leaves your hands except answers you submit for AI grading).
To move: **Sync & settings → Copy** on device A, paste into the same box on device B →
**Import**. It carries both progress and the answer log.

## Adding your own questions

Drop items into any file in `lib/bank/` following the schema:

```js
{
  id: "civ21",            // unique
  s: "civil",             // remedial | civil | comtax | political | labor | criminal
  t: "recall",            // "recall" or "hypo"
  topic: "Short label",
  q: "The question…",
  a: "The model answer…",
  k: ["Key point 1", "Key point 2", "Key point 3"],  // the grading rubric
}
```

New cards enter the rotation automatically. (A good weekend ritual: convert the misses
in your review log into new, sharper cards.)

## Honest disclaimers

- Questions and model answers were drafted against the 2026 syllabus and the June 30,
  2025 jurisprudence cutoff, but **verify doctrine against your reviewer** (Divina) —
  this is a drilling tool, not authority.
- AI grading is a rubric check by a language model: excellent for spotting missed key
  points and sloppy structure, not a substitute for your own reading of suggested
  answers.
- localStorage can be wiped by clearing browser data — export your log now and then.
