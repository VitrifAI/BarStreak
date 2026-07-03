// BarStreak — scheduling + progress engine (SM-2-lite, tuned for a 10-week runway)

const KEY = "barstreak-v1";
const DAY = 24 * 60 * 60 * 1000;
export const DAILY_GOAL = 5;
export const MAX_INTERVAL = 21; // days — no point scheduling past the bar

export const LEVELS = [
  [0, "Freshie"],
  [120, "Recit Survivor"],
  [300, "Digest Machine"],
  [600, "Bar Reviewee"],
  [1000, "Pre-Week Warrior"],
  [1600, "Bar Taker"],
  [2500, "Passer"],
  [3800, "Topnotcher"],
  [5500, "Chief Justice"],
];

export function levelFor(xp) {
  let cur = LEVELS[0], next = null;
  for (let i = 0; i < LEVELS.length; i++) {
    if (xp >= LEVELS[i][0]) cur = LEVELS[i];
    else { next = LEVELS[i]; break; }
  }
  const base = cur[0];
  const cap = next ? next[0] : cur[0] + 1;
  const pct = next ? Math.min(100, Math.round(((xp - base) / (cap - base)) * 100)) : 100;
  return { name: cur[1], pct, next: next ? next[1] : null };
}

function todayKey(ts = Date.now()) {
  const d = new Date(ts);
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}

export function load() {
  if (typeof window === "undefined") return blank();
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return blank();
    const s = JSON.parse(raw);
    return { ...blank(), ...s, cards: s.cards || {} };
  } catch {
    return blank();
  }
}

function blank() {
  return { cards: {}, xp: 0, streak: 0, lastActive: null, todayCount: 0, todayKey: todayKey() };
}

export function save(state) {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEY, JSON.stringify(state));
}

function rollDay(state) {
  const tk = todayKey();
  if (state.todayKey !== tk) {
    state.todayKey = tk;
    state.todayCount = 0;
  }
  return state;
}

// quality: 0 = missed, 1 = partial, 2 = got it
export function gradeCard(state, q, quality) {
  rollDay(state);
  const now = Date.now();
  const c = state.cards[q.id] || { ef: 2.5, interval: 0, reps: 0, lapses: 0 };

  if (quality === 0) {
    c.ef = Math.max(1.3, c.ef - 0.3);
    c.interval = 0;
    c.reps = 0;
    c.lapses += 1;
    c.due = now + 10 * 60 * 1000; // see it again in ~10 minutes
  } else if (quality === 1) {
    c.ef = Math.max(1.3, c.ef - 0.15);
    c.interval = 1;
    c.reps += 1;
    c.due = now + DAY;
  } else {
    c.ef = Math.min(2.8, c.ef + 0.05);
    c.reps += 1;
    if (c.reps === 1) c.interval = 1;
    else if (c.reps === 2) c.interval = 3;
    else c.interval = Math.min(MAX_INTERVAL, Math.round(c.interval * c.ef));
    c.due = now + c.interval * DAY;
  }
  c.last = now;
  state.cards[q.id] = c;

  // XP: reward showing up, reward mastery more
  const table = q.t === "hypo" ? [4, 12, 25] : [2, 5, 10];
  state.xp += table[quality];

  // streak: any graded answer keeps the day alive
  const tk = todayKey();
  if (state.lastActive !== tk) {
    const yesterday = todayKey(now - DAY);
    state.streak = state.lastActive === yesterday ? state.streak + 1 : 1;
    state.lastActive = tk;
  }
  state.todayCount += 1;

  save(state);
  return { gainedXp: table[quality], interval: c.interval };
}

// Pick the next card: overdue first (oldest due), else a new one.
export function nextCard(state, bank, subjects, subjectKey) {
  rollDay(state);
  const now = Date.now();
  const pool =
    subjectKey === "mix" ? bank : bank.filter((q) => q.s === subjectKey);

  const due = pool
    .filter((q) => state.cards[q.id] && state.cards[q.id].due <= now)
    .sort((a, b) => state.cards[a.id].due - state.cards[b.id].due);
  if (due.length) return due[0];

  const fresh = pool.filter((q) => !state.cards[q.id]);
  if (!fresh.length) {
    // nothing new, nothing due — offer the soonest-due card anyway (over-review beats idle time)
    const soonest = pool
      .filter((q) => state.cards[q.id])
      .sort((a, b) => state.cards[a.id].due - state.cards[b.id].due)[0];
    return soonest || null;
  }

  if (subjectKey !== "mix") return fresh[Math.floor(Math.random() * fresh.length)];

  // Smart Mix: weight new-card selection by exam weight
  const bySubj = {};
  fresh.forEach((q) => (bySubj[q.s] = bySubj[q.s] || []).push(q));
  const entries = Object.keys(bySubj).map((s) => ({
    s,
    w: (subjects.find((x) => x.key === s) || { weight: 10 }).weight,
    qs: bySubj[s],
  }));
  const total = entries.reduce((a, e) => a + e.w, 0);
  let r = Math.random() * total;
  for (const e of entries) {
    r -= e.w;
    if (r <= 0) return e.qs[Math.floor(Math.random() * e.qs.length)];
  }
  return fresh[0];
}

export function subjectStats(state, bank, subjects) {
  const now = Date.now();
  return subjects.map((s) => {
    const pool = bank.filter((q) => q.s === s.key);
    let due = 0, learned = 0, seen = 0;
    pool.forEach((q) => {
      const c = state.cards[q.id];
      if (!c) return;
      seen++;
      if (c.due <= now) due++;
      if (c.interval >= 7) learned++;
    });
    return { ...s, total: pool.length, due, seen, learned };
  });
}

export function exportProgress(state) {
  return JSON.stringify(state);
}

export function importProgress(raw) {
  const s = JSON.parse(raw);
  // combined format: { progress, log }
  if (s && typeof s === "object" && "progress" in s) {
    if (!s.progress || !("cards" in s.progress)) throw new Error("bad file");
    save({ ...blank(), ...s.progress });
    if (Array.isArray(s.log)) saveLog(s.log);
    return load();
  }
  if (!s || typeof s !== "object" || !("cards" in s)) throw new Error("bad file");
  save({ ...blank(), ...s });
  return load();
}

export function resetProgress() {
  if (typeof window !== "undefined") localStorage.removeItem(KEY);
  return blank();
}

// ---------- answer log (for longitudinal skills review) ----------
const LOG_KEY = "barstreak-log-v1";
const LOG_CAP = 1000;

export function loadLog() {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(LOG_KEY)) || [];
  } catch {
    return [];
  }
}

export function saveLog(log) {
  if (typeof window !== "undefined") localStorage.setItem(LOG_KEY, JSON.stringify(log || []));
}

export function logAnswer(entry) {
  if (typeof window === "undefined") return;
  const log = loadLog();
  log.push(entry);
  while (log.length > LOG_CAP) log.shift();
  saveLog(log);
}

export function clearLog() {
  if (typeof window !== "undefined") localStorage.removeItem(LOG_KEY);
}

export function exportLogJSON() {
  return JSON.stringify(loadLog(), null, 2);
}

export function exportLogMarkdown(subjects) {
  const names = Object.fromEntries((subjects || []).map((s) => [s.key, s.label]));
  return loadLog()
    .map((e) => {
      const d = new Date(e.ts);
      const stamp = d.toISOString().slice(0, 16).replace("T", " ");
      const head = `## [${stamp}] ${names[e.s] || e.s} — ${e.topic} (${e.t}${e.score != null ? `, AI ${e.score}/100` : ""}, ${e.verdict})`;
      const lines = [head, `**Q:** ${e.q}`, `**My answer:** ${e.userAnswer || "(blank)"}`];
      if (e.missed && e.missed.length) lines.push(`**Missed:** ${e.missed.join("; ")}`);
      if (e.feedback) lines.push(`**Examiner:** ${e.feedback}`);
      if (e.secondsUsed != null) lines.push(`**Time:** ${Math.round(e.secondsUsed / 60)} min`);
      return lines.join("\n");
    })
    .join("\n\n---\n\n");
}
