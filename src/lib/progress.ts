/** Local-only study streak + roadmap checklist storage. Nothing leaves the device. */

export interface StreakState {
  /** ISO dates (YYYY-MM-DD) the student checked in. */
  days: string[];
  notes: Record<string, string>;
}

const STREAK_KEY = "careernexa.streak";
const CHECK_KEY = "careernexa.checklist";

export function today(): string {
  return localDateKey(new Date());
}

function localDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* ignore */
  }
}

export function loadStreak(): StreakState {
  const s = read<StreakState>(STREAK_KEY, { days: [], notes: {} });
  return { days: Array.isArray(s.days) ? s.days : [], notes: s.notes ?? {} };
}

export function checkIn(note: string): StreakState {
  const s = loadStreak();
  const d = today();
  if (!s.days.includes(d)) s.days = [...s.days, d].sort();
  if (note.trim()) s.notes[d] = note.trim();
  write(STREAK_KEY, s);
  return s;
}

/** Consecutive days ending today (or yesterday, so a streak survives until midnight). */
export function currentStreak(days: string[]): number {
  const set = new Set(days);
  const cursor = new Date();
  if (!set.has(localDateKey(cursor))) cursor.setDate(cursor.getDate() - 1);
  let n = 0;
  for (;;) {
    const key = localDateKey(cursor);
    if (!set.has(key)) break;
    n += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return n;
}

export function longestStreak(days: string[]): number {
  const sorted = [...new Set(days)].sort();
  let best = 0;
  let run = 0;
  let prev: number | null = null;
  for (const d of sorted) {
    const t = new Date(`${d}T00:00:00`).getTime();
    run = prev !== null && t - prev === 86400000 ? run + 1 : 1;
    prev = t;
    best = Math.max(best, run);
  }
  return best;
}

/** Last 28 days, oldest first — for the little activity grid. */
export function recentDays(days: string[], span = 28) {
  const set = new Set(days);
  const out: { date: string; done: boolean }[] = [];
  for (let i = span - 1; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const key = localDateKey(d);
    out.push({ date: key, done: set.has(key) });
  }
  return out;
}

export function loadChecklist(): Record<string, boolean> {
  return read<Record<string, boolean>>(CHECK_KEY, {});
}

export function toggleStep(id: string): Record<string, boolean> {
  const c = loadChecklist();
  c[id] = !c[id];
  write(CHECK_KEY, c);
  return c;
}

export function resetChecklist(prefix: string) {
  const c = loadChecklist();
  Object.keys(c).forEach((k) => {
    if (k.startsWith(prefix)) delete c[k];
  });
  write(CHECK_KEY, c);
  return c;
}
