import { PATHS, matchPaths, type CareerPath, type PathMatch } from "./paths";

export interface CareerPrefs {
  /** How long the student is willing to study/prepare before earning. */
  patience: "short" | "medium" | "long" | "";
  /** What they want to work with all day. */
  workWith: "people" | "ideas" | "hands" | "";
  /** Security vs building their own thing. */
  security: "stable" | "own" | "balanced" | "";
}

export const CAREER_PREF_QUESTIONS = [
  {
    key: "patience" as const,
    q: "How long can you happily keep preparing before you start earning?",
    hindi: "कमाई शुरू होने से पहले आप कितने साल तैयारी कर सकते हैं?",
    options: [
      { v: "short" as const, label: "1–2 years, I want to start soon" },
      { v: "medium" as const, label: "3–4 years of a degree is fine" },
      { v: "long" as const, label: "5+ years, I will go the distance" },
    ],
  },
  {
    key: "workWith" as const,
    q: "On a normal working day, what do you want to be surrounded by?",
    hindi: "एक आम दिन में आप किसके साथ काम करना चाहेंगे?",
    options: [
      { v: "people" as const, label: "People — talking, helping, leading" },
      { v: "ideas" as const, label: "Ideas, numbers, screens and systems" },
      { v: "hands" as const, label: "Real things — body, machines, field work" },
    ],
  },
  {
    key: "security" as const,
    q: "Which life sounds more like yours?",
    hindi: "कौन सी ज़िंदगी आपको ज़्यादा अपनी लगती है?",
    options: [
      { v: "stable" as const, label: "A secure, respected job with a fixed path" },
      { v: "own" as const, label: "Building my own thing, even if it is risky" },
      { v: "balanced" as const, label: "A bit of both — steady first, my own later" },
    ],
  },
];

const PATIENCE: Record<"short" | "medium" | "long", string[]> = {
  short: ["design", "media", "marketing", "hands", "sports", "business"],
  medium: ["software", "engineering", "business", "finance", "psychology", "teaching", "design"],
  long: ["doctor", "ias", "law", "finance", "defence", "teaching"],
};

const WORK_WITH: Record<"people" | "ideas" | "hands", string[]> = {
  people: ["law", "ias", "teaching", "psychology", "marketing", "media", "business", "doctor"],
  ideas: ["software", "finance", "engineering", "design", "law", "business"],
  hands: ["hands", "engineering", "defence", "sports", "doctor", "media"],
};

const SECURITY: Record<"stable" | "own" | "balanced", string[]> = {
  stable: ["ias", "defence", "teaching", "doctor", "engineering", "finance"],
  own: ["business", "design", "media", "marketing", "sports", "hands", "software"],
  balanced: ["software", "finance", "law", "psychology", "engineering", "marketing"],
};

/**
 * Career matching. Unlike the stream assessment, the questionnaire here is about
 * the LIFE the student wants, so preferences carry real weight next to their own words.
 */
export function rankCareers(
  interests: string[],
  freeText: string,
  prefs: CareerPrefs,
): PathMatch[] {
  const base = matchPaths(interests, freeText);
  const boost = (id: string) => {
    let b = 0;
    if (prefs.patience && PATIENCE[prefs.patience].includes(id)) b += 14;
    if (prefs.workWith && WORK_WITH[prefs.workWith].includes(id)) b += 14;
    if (prefs.security && SECURITY[prefs.security].includes(id)) b += 12;
    return b;
  };
  return base
    .map((m) => ({ path: m.path, score: m.score + boost(m.path.id) }))
    .sort((a, b) => b.score - a.score);
}

export interface CareerResult {
  name: string;
  stage: string;
  interests: string[];
  words: string;
  prefs: CareerPrefs;
  topIds: string[];
  createdAt: string;
}

const KEY = "nexs-career-result";

export function saveCareerResult(r: CareerResult) {
  try {
    localStorage.setItem(KEY, JSON.stringify(r));
  } catch {
    /* storage unavailable */
  }
}

export function loadCareerResult(): CareerResult | null {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as CareerResult) : null;
  } catch {
    return null;
  }
}

export function pathsFromIds(ids: string[]): CareerPath[] {
  return ids.map((id) => PATHS.find((p) => p.id === id)).filter((p): p is CareerPath => Boolean(p));
}

export function buildCareerReportHtml(r: CareerResult, paths: CareerPath[]) {
  const top = paths[0];
  return `<!doctype html><html lang="en"><head><meta charset="utf-8">
<title>Career report — ${r.name}</title>
<style>body{font-family:Georgia,serif;max-width:820px;margin:40px auto;padding:0 24px;line-height:1.65;color:#13251a}
h1{color:#14532d}h2{color:#166534;margin-top:30px}h3{margin-bottom:4px}
a{color:#166534}small{color:#5b6b5f}</style></head><body>
<h1>Career Nexs — Career Report</h1>
<p><strong>${r.name}</strong> · ${r.stage} · ${new Date(r.createdAt).toLocaleDateString()}</p>
${top ? `<p>Best-fit career field: <strong>${top.emoji} ${top.name}</strong> (${top.hindi})</p><p><em>${top.why}</em></p>` : ""}
${paths
  .map(
    (p) => `<h2>${p.emoji} ${p.name} — ${p.hindi}</h2>
<p>${p.why}</p>
<p><strong>Entrance exams:</strong> ${p.exams.join(", ")}</p>
<p><strong>Subjects:</strong> ${p.subjects.join(", ")}</p>
${p.milestones.map((m) => `<h3>${m.phase}</h3><ul>${m.steps.map((s) => `<li>${s}</li>`).join("")}</ul>`).join("")}
<h3>Resources</h3><ul>${p.resources.map((res) => `<li><a href="${res.url}">${res.name}</a> — <small>${res.type} · ${res.kind}</small><br><small>${res.note}</small></li>`).join("")}</ul>`,
  )
  .join("")}
<p><small>In your own words: ${r.words || "—"}</small></p>
<hr><p><small>Career Nexs · Designed &amp; developed by Navya Poddar</small></p>
</body></html>`;
}
