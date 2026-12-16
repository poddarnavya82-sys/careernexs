import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Flame, CheckCircle2, Circle, Download, Trash2, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress as Bar } from "@/components/ui/progress";
import {
  STREAMS,
  STREAM_ORDER,
  loadResult,
  loadHistory,
  makeActive,
  deleteFromHistory,
  type AssessmentResult,
  type StreamKey,
} from "@/lib/assessment";
import { buildReportHtml, downloadHtml } from "@/lib/report";
import {
  loadStreak,
  checkIn,
  currentStreak,
  longestStreak,
  recentDays,
  loadChecklist,
  toggleStep,
  resetChecklist,
  today,
  type StreakState,
} from "@/lib/progress";

export const Route = createFileRoute("/progress")({
  head: () => ({
    meta: [
      { title: "My progress — streak & checklist | Career Nexs" },
      {
        name: "description",
        content:
          "Check in daily, keep your study streak alive, tick off your roadmap step by step and revisit every career report you have taken.",
      },
      { property: "og:title", content: "My progress — streak & checklist | Career Nexs" },
      {
        property: "og:description",
        content: "Daily check-ins, a tickable roadmap and all your saved career reports.",
      },
      { property: "og:type", content: "website" },
      { name: "robots", content: "noindex, follow" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  staticData: { sitemap: false },
  component: ProgressPage,
});

function ProgressPage() {
  const [ready, setReady] = useState(false);
  const [streak, setStreak] = useState<StreakState>({ days: [], notes: {} });
  const [note, setNote] = useState("");
  const [checks, setChecks] = useState<Record<string, boolean>>({});
  const [stream, setStream] = useState<StreamKey>("science");
  const [history, setHistory] = useState<AssessmentResult[]>([]);

  useEffect(() => {
    setStreak(loadStreak());
    setChecks(loadChecklist());
    setHistory(loadHistory());
    const r = loadResult();
    if (r) setStream(r.top);
    setReady(true);
  }, []);

  const info = STREAMS[stream];
  const allSteps = info.roadmap.flatMap((p) => p.steps.map((s) => `${stream}::${p.phase}::${s}`));
  const done = allSteps.filter((id) => checks[id]).length;
  const pct = allSteps.length ? Math.round((done / allSteps.length) * 100) : 0;
  const checkedInToday = streak.days.includes(today());
  const grid = recentDays(streak.days);

  return (
    <main className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="text-3xl font-bold sm:text-4xl">My progress</h1>
      <p className="mt-2 text-muted-foreground">
        Small steps every day beat one big day. Everything here is stored privately on your device.
      </p>

      {/* Streak */}
      <section className="glass-card mt-8 rounded-3xl p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="flex items-center gap-2 text-xl font-semibold">
            <Flame className="size-5 text-primary" /> Study streak
          </h2>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <span>
              <strong className="text-2xl text-primary">{currentStreak(streak.days)}</strong> day
              streak
            </span>
            <span>
              Best <strong className="text-foreground">{longestStreak(streak.days)}</strong>
            </span>
            <span>
              Total <strong className="text-foreground">{streak.days.length}</strong>
            </span>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {grid.map((d) => (
            <span
              key={d.date}
              title={d.date}
              className={`size-5 rounded-md ${d.done ? "bg-primary" : "bg-secondary"}`}
            />
          ))}
        </div>

        <div className="mt-5 flex flex-col gap-2 sm:flex-row">
          <Input
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="What did you study or build today? (optional)"
            className="rounded-2xl"
          />
          <Button
            className="rounded-2xl"
            disabled={checkedInToday && !note.trim()}
            onClick={() => {
              setStreak({ ...checkIn(note) });
              setNote("");
            }}
          >
            {checkedInToday ? "Update today" : "Check in for today"}
          </Button>
        </div>
        {checkedInToday && (
          <p className="mt-3 text-sm text-primary">
            ✅ Checked in today{streak.notes[today()] ? ` — “${streak.notes[today()]}”` : ""}. Proud
            of you.
          </p>
        )}
      </section>

      {/* Checklist */}
      <section className="glass-card mt-6 rounded-3xl p-6">
        <h2 className="text-xl font-semibold">Roadmap checklist</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Tick each step as you finish it — your progress saves automatically.
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {STREAM_ORDER.map((k) => (
            <Button
              key={k}
              type="button"
              size="sm"
              variant={stream === k ? "default" : "outline"}
              onClick={() => setStream(k)}
              className="rounded-full"
            >
              {STREAMS[k].emoji} {STREAMS[k].name.split(",")[0]}
            </Button>
          ))}
        </div>

        <div className="mt-5">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">
              {done} of {allSteps.length} steps done
            </span>
            <span className="font-semibold text-primary">{pct}%</span>
          </div>
          <Bar value={pct} className="mt-2" />
        </div>

        <div className="mt-6 grid gap-6">
          {info.roadmap.map((phase) => (
            <div key={phase.phase}>
              <h3 className="font-semibold text-primary">{phase.phase}</h3>
              <ul className="mt-2 grid gap-1">
                {phase.steps.map((s) => {
                  const id = `${stream}::${phase.phase}::${s}`;
                  const isDone = !!checks[id];
                  return (
                    <li key={id}>
                      <Button
                        type="button"
                        variant="ghost"
                        onClick={() => setChecks({ ...toggleStep(id) })}
                        className="h-auto w-full justify-start whitespace-normal rounded-xl px-2 py-2 text-left text-sm font-normal"
                      >
                        {isDone ? (
                          <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                        ) : (
                          <Circle className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                        )}
                        <span className={isDone ? "text-muted-foreground line-through" : ""}>
                          {s}
                        </span>
                      </Button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        <Button
          variant="ghost"
          className="mt-5 rounded-full"
          onClick={() => setChecks({ ...resetChecklist(`${stream}::`) })}
        >
          <RotateCcw className="mr-1.5 size-4" /> Reset this path
        </Button>
      </section>

      {/* Saved reports */}
      <section className="glass-card mt-6 rounded-3xl p-6">
        <h2 className="text-xl font-semibold">My saved reports</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Every assessment you take is saved here. Open an old one any time or download it again.
        </p>

        {ready && history.length === 0 && (
          <div className="mt-4 text-sm text-muted-foreground">
            No reports yet.{" "}
            <Link to="/assessment" className="text-primary underline">
              Take the assessment
            </Link>{" "}
            and it will appear here.
          </div>
        )}

        <ul className="mt-4 grid gap-3">
          {history.map((r) => (
            <li
              key={r.createdAt}
              className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border px-4 py-3"
            >
              <div className="text-sm">
                <p className="font-medium">
                  {STREAMS[r.top].emoji} {STREAMS[r.top].name}
                </p>
                <p className="text-muted-foreground">
                  {r.name} · {r.grade} · {new Date(r.createdAt).toLocaleDateString()}
                </p>
              </div>
              <div className="flex gap-2">
                <Button
                  asChild
                  size="sm"
                  variant="secondary"
                  className="rounded-full"
                  onClick={() => makeActive(r)}
                >
                  <Link to="/results">Open</Link>
                </Button>
                <Button
                  size="sm"
                  variant="secondary"
                  className="rounded-full"
                  onClick={() => downloadHtml(`CareerNexs-${r.name}.html`, buildReportHtml(r))}
                >
                  <Download className="size-4" />
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  className="rounded-full"
                  onClick={() => {
                    deleteFromHistory(r.createdAt);
                    setHistory(loadHistory());
                  }}
                >
                  <Trash2 className="size-4" />
                </Button>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
