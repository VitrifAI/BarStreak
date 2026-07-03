"use client";

import { useEffect, useRef, useState } from "react";
import { BANK, SUBJECTS } from "../lib/bank";
import {
  load, gradeCard, nextCard, subjectStats, levelFor,
  exportProgress, importProgress, resetProgress, DAILY_GOAL,
  logAnswer, loadLog, exportLogJSON, exportLogMarkdown, clearLog,
} from "../lib/srs";
import { pickNuggets } from "../lib/nuggets";

const HYPO_SECONDS = 12 * 60;

function fmt(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export default function Home() {
  const [st, setSt] = useState(null);           // progress state (client-only)
  const [subject, setSubject] = useState("mix");
  const [card, setCard] = useState(null);
  const [phase, setPhase] = useState("idle");   // idle | answering | graded
  const [answer, setAnswer] = useState("");
  const [reveal, setReveal] = useState(false);  // self-grade reveal
  const [result, setResult] = useState(null);   // {score, verdict, feedback, missed, gainedXp, interval, mode}
  const [busy, setBusy] = useState(false);
  const [secs, setSecs] = useState(HYPO_SECONDS);
  const [ai, setAi] = useState(false);
  const [toast, setToast] = useState(null);
  const [showSettings, setShowSettings] = useState(false);
  const [ioText, setIoText] = useState("");
  const [pop, setPop] = useState(false);
  const [showLog, setShowLog] = useState(false);
  const [logEntries, setLogEntries] = useState([]);
  const [nuggets, setNuggets] = useState([]);
  const timerRef = useRef(null);

  useEffect(() => { setSt(load()); }, []);
  useEffect(() => {
    fetch("/api/grade").then((r) => r.json()).then((d) => setAi(!!d.configured)).catch(() => setAi(false));
  }, []);

  // hypo countdown
  useEffect(() => {
    clearInterval(timerRef.current);
    if (phase === "answering" && card?.t === "hypo") {
      timerRef.current = setInterval(() => setSecs((s) => (s > 0 ? s - 1 : 0)), 1000);
    }
    return () => clearInterval(timerRef.current);
  }, [phase, card]);

  if (!st) return null; // avoid SSR/localStorage mismatch

  const stats = subjectStats(st, BANK, SUBJECTS);
  const totalDue = stats.reduce((a, s) => a + s.due, 0);
  const lvl = levelFor(st.xp);

  function download(name, text, type) {
    const blob = new Blob([text], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = name;
    a.click();
    URL.revokeObjectURL(url);
  }

  function draw() {
    const q = nextCard(st, BANK, SUBJECTS, subject);
    if (!q) { setCard(null); setPhase("idle"); return; }
    setCard(q); setAnswer(""); setReveal(false); setResult(null); setNuggets([]);
    setSecs(HYPO_SECONDS); setPhase("answering");
  }

  function finish(quality, aiResult) {
    const prevStreak = st.streak;
    const r = gradeCard(st, card, quality);
    setSt({ ...st });
    if (st.streak > prevStreak) { setPop(true); setTimeout(() => setPop(false), 600); }
    const verdict = quality === 2 ? "correct" : quality === 1 ? "partial" : "incorrect";
    logAnswer({
      ts: Date.now(), id: card.id, s: card.s, topic: card.topic, t: card.t,
      q: card.q, userAnswer: answer, mode: aiResult ? "ai" : "self",
      quality, verdict: aiResult?.verdict || verdict, score: aiResult?.score ?? null,
      feedback: aiResult?.feedback || null, missed: aiResult?.missed || [],
      secondsUsed: card.t === "hypo" ? HYPO_SECONDS - secs : null,
    });
    setNuggets(pickNuggets(st, card.s, 2));
    setResult({
      mode: aiResult ? "ai" : "self",
      score: aiResult?.score ?? null,
      verdict: aiResult?.verdict || verdict,
      feedback: aiResult?.feedback || null,
      missed: aiResult?.missed || [],
      gainedXp: r.gainedXp,
      interval: r.interval,
    });
    setReveal(true);
    setPhase("graded");
    setToast(`+${r.gainedXp} XP · next in ${r.interval === 0 ? "10 min" : r.interval + "d"}`);
    setTimeout(() => setToast(null), 2400);
  }

  async function aiGrade() {
    if (!answer.trim()) { setToast("Write your answer on the pad first."); setTimeout(() => setToast(null), 2000); return; }
    setBusy(true);
    try {
      const res = await fetch("/api/grade", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: card.q, modelAnswer: card.a, keyPoints: card.k, userAnswer: answer, type: card.t }),
      });
      if (!res.ok) throw new Error("no-ai");
      const data = await res.json();
      const quality = data.score >= 75 ? 2 : data.score >= 45 ? 1 : 0;
      finish(quality, data);
    } catch {
      setToast("AI grading unavailable — self-grade below.");
      setTimeout(() => setToast(null), 2600);
      setReveal(true);
    } finally { setBusy(false); }
  }

  function isMissed(kp) {
    if (!result?.missed?.length) return false;
    const a = kp.toLowerCase();
    return result.missed.some((m) => {
      const b = String(m).toLowerCase();
      return a === b || a.includes(b) || b.includes(a);
    });
  }

  const subjMeta = card ? SUBJECTS.find((s) => s.key === card.s) : null;

  return (
    <main className="wrap">
      <header className="masthead">
        <div className="brand">BAR<span className="tick">/</span>STREAK</div>
        <div className="vitals">
          <span className={`flame ${pop ? "pop" : ""}`}>🔥 <b>{st.streak}</b></span>
          <span>⚖ <b>{st.xp}</b> XP</span>
        </div>
      </header>
      <div className="levelrow">
        <span>{lvl.name}</span>
        <div className="levelbar"><div style={{ width: `${lvl.pct}%` }} /></div>
        <span>{lvl.next ? `→ ${lvl.next}` : "max"}</span>
      </div>

      <nav className="chips" aria-label="Subjects">
        <button className={`chip ${subject === "mix" ? "on" : ""}`} onClick={() => setSubject("mix")}>
          SMART MIX {totalDue > 0 && <span className="due">{totalDue} due</span>}
        </button>
        {stats.map((s) => (
          <button key={s.key} className={`chip ${subject === s.key ? "on" : ""}`} onClick={() => setSubject(s.key)}>
            {s.short} <small>{s.weight}%</small>
            {s.due > 0 && <span className="due">{s.due}</span>}
          </button>
        ))}
      </nav>

      {phase === "idle" && (
        <div className="card">
          <p className="empty">
            <b>{subject === "mix" ? "Weighted across all six subjects" : SUBJECTS.find((x) => x.key === subject)?.label}.</b>
            <br />Due cards come first; new ones follow. One tap, one rep.
          </p>
          <button className="btn primary big" onClick={draw}>Give me a question</button>
        </div>
      )}

      {card && phase !== "idle" && (
        <section className="card">
          <div className="eyebrow">
            <span><span className="subj">{subjMeta?.label}</span> · {card.t === "hypo" ? "Hypothetical" : "Recall"}</span>
            {card.t === "hypo" && phase === "answering" && (
              <span className={`clock ${secs < 120 ? "low" : ""}`}>{fmt(secs)}</span>
            )}
          </div>
          <div className="topic">{card.topic}</div>
          <p className="qtext">{card.q}</p>

          {phase === "answering" && (
            <>
              <textarea
                className="pad"
                placeholder={card.t === "hypo" ? "Answer / Legal basis / Application / Conclusion…" : "Blurt it from memory…"}
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
              />
              {!reveal && (
                <div className="row">
                  <button className="btn primary" onClick={aiGrade} disabled={busy}>
                    {busy ? "Grading…" : "Submit for grading"}
                  </button>
                  <button className="btn" onClick={() => setReveal(true)}>Self-grade</button>
                </div>
              )}
            </>
          )}

          {reveal && (
            <>
              <div className="model">
                <h4>Model answer</h4>
                {card.a}
              </div>
              <div className="kp">
                <h4>Key points</h4>
                <ul>
                  {card.k.map((kp, i) => (
                    <li key={i} className={phase === "graded" && isMissed(kp) ? "missed" : ""}>{kp}</li>
                  ))}
                </ul>
              </div>
            </>
          )}

          {phase === "answering" && reveal && (
            <div className="gradebtns">
              <button className="btn g-pass" onClick={() => finish(2, null)}>Got it</button>
              <button className="btn g-part" onClick={() => finish(1, null)}>Partial</button>
              <button className="btn g-fail" onClick={() => finish(0, null)}>Missed</button>
            </div>
          )}

          {phase === "graded" && result && (
            <div className={`verdict ${result.verdict}`}>
              <h3>{result.verdict === "correct" ? "Point earned" : result.verdict === "partial" ? "Half a point" : "Examiner disagrees"}</h3>
              {result.score !== null && <div className="scorebig">{result.score}/100</div>}
              {result.feedback && <p>{result.feedback}</p>}
              <p style={{ color: "var(--faint)", fontSize: 13 }}>
                {result.interval === 0 ? "Coming back in ~10 minutes." : `Scheduled again in ${result.interval} day${result.interval > 1 ? "s" : ""}.`}
              </p>
            </div>
          )}

          {phase === "graded" && nuggets.length > 0 && (
            <div className="nuggets">
              <h4>Two for the road — {subjMeta?.label}</h4>
              {nuggets.map((n) => (
                <div className="nugget" key={n.id}>
                  <span className="tag">{n.tag}</span>
                  {n.text}
                </div>
              ))}
            </div>
          )}

          {phase === "graded" && (
            <div className="row">
              <button className="btn primary big" onClick={draw}>Next question</button>
            </div>
          )}
        </section>
      )}

      <div className="deskfoot">
        <span className="goal">Today: <b>{st.todayCount}</b>/{DAILY_GOAL}</span>
        <span className={`aipill ${ai ? "on" : ""}`}>{ai ? "AI grading: on" : "AI grading: off — self-grade mode"}</span>
        <button className="linky" onClick={() => { setLogEntries(loadLog()); setShowLog(true); }}>
          Review log
        </button>
        <button className="linky" onClick={() => { setIoText(JSON.stringify({ progress: JSON.parse(exportProgress(st)), log: loadLog() })); setShowSettings(true); }}>
          Sync & settings
        </button>
      </div>

      <section className="mastery">
        <h4>Mastery — cards held ≥ 7 days</h4>
        {stats.map((s) => (
          <div className="mrow" key={s.key}>
            <span>{s.label}</span>
            <div className="mbar"><div style={{ width: `${s.total ? Math.round((s.learned / s.total) * 100) : 0}%` }} /></div>
            <span className="n">{s.learned}/{s.total}</span>
          </div>
        ))}
      </section>

      {showSettings && (
        <div className="scrim" onClick={() => setShowSettings(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3>Sync & settings</h3>
            <p>
              Progress lives in this browser. To move it to another device, copy the code below there and press Import.
            </p>
            <textarea value={ioText} onChange={(e) => setIoText(e.target.value)} />
            <div className="row">
              <button className="btn" onClick={() => { navigator.clipboard?.writeText(ioText); setToast("Copied."); setTimeout(() => setToast(null), 1500); }}>Copy</button>
              <button className="btn primary" onClick={() => {
                try { setSt(importProgress(ioText)); setShowSettings(false); setToast("Progress imported."); }
                catch { setToast("That code didn't parse."); }
                setTimeout(() => setToast(null), 2000);
              }}>Import</button>
              <button className="btn" onClick={() => {
                if (confirm("Reset all progress on this device?")) { setSt(resetProgress()); setShowSettings(false); setCard(null); setPhase("idle"); }
              }}>Reset</button>
            </div>
            <p style={{ marginTop: 12 }}>
              AI grading uses your own key set in Vercel — <code>OPENROUTER_API_KEY</code> (DeepSeek et al.)
              or <code>ANTHROPIC_API_KEY</code>. Without one, self-grading works fully offline.
            </p>
          </div>
        </div>
      )}

      {showLog && (
        <div className="scrim" onClick={() => setShowLog(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3>Review log · {logEntries.length} answer{logEntries.length === 1 ? "" : "s"}</h3>
            <p>
              Every graded rep is captured — question, your exact words, verdict, missed points, and time used.
              Export it and feed it to Claude now and then for a longitudinal read on issue-spotting, legal basis,
              application, and clarity of writing.
            </p>
            {logEntries.slice(-5).reverse().map((e, i) => (
              <p key={i} style={{ fontSize: 12.5, borderTop: "1px solid var(--rule)", paddingTop: 8 }}>
                <b>{new Date(e.ts).toLocaleDateString()}</b> · {e.topic} — {e.verdict}
                {e.score != null ? ` (${e.score}/100)` : ""}
              </p>
            ))}
            <div className="row">
              <button className="btn primary" onClick={() => download("barstreak-log.md", exportLogMarkdown(SUBJECTS), "text/markdown")}>
                Download .md
              </button>
              <button className="btn" onClick={() => download("barstreak-log.json", exportLogJSON(), "application/json")}>
                Download .json
              </button>
              <button className="btn" onClick={() => {
                if (confirm("Clear the entire answer log?")) { clearLog(); setLogEntries([]); }
              }}>
                Clear
              </button>
            </div>
          </div>
        </div>
      )}

      {toast && <div className="toast">{toast}</div>}
    </main>
  );
}
