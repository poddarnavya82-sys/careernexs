import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/relax")({
  head: () => ({
    meta: [
      { title: "Calm Zone — reset your mind | Career Nexs" },
      {
        name: "description",
        content:
          "Breathing exercise, grounding steps, affirmations and a colour-tap game to relax a student mind under pressure.",
      },
      { property: "og:title", content: "Calm Zone — reset your mind | Career Nexs" },
      {
        property: "og:description",
        content: "Breathe, ground yourself, and let the pressure drop.",
      },
      { property: "og:url", content: "https://careernexs.lovable.app/relax" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://careernexs.lovable.app/relax" }],
  }),
  staticData: { sitemap: true },
  component: Relax,
});

const AFFIRMATIONS = [
  "Your marks are a moment. You are a lifetime.",
  "आपकी गति अलग है, दिशा गलत नहीं।",
  "Confusion means you are thinking, not failing.",
  "You are allowed to change your mind about your future.",
  "One honest hour beats six distracted ones.",
  "The comparison you're making isn't fair to you.",
  "आप अकेले नहीं हैं। हर बड़ा नाम कभी उलझन में था।",
];

const PHASES = [
  { label: "Breathe in", secs: 4, scale: 1.35 },
  { label: "Hold", secs: 4, scale: 1.35 },
  { label: "Breathe out", secs: 6, scale: 0.85 },
];

function Breathing() {
  const [running, setRunning] = useState(false);
  const [phase, setPhase] = useState(0);
  const [left, setLeft] = useState(PHASES[0]!.secs);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!running) return;
    timer.current = setInterval(() => {
      setLeft((l) => {
        if (l > 1) return l - 1;
        setPhase((p) => {
          const next = (p + 1) % PHASES.length;
          setLeft(PHASES[next]!.secs);
          return next;
        });
        return PHASES[(phase + 1) % PHASES.length]!.secs;
      });
    }, 1000);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [running, phase]);

  const p = PHASES[phase]!;

  return (
    <div className="glass-card grid place-items-center gap-6 rounded-3xl p-8 text-center">
      <h2 className="text-xl font-semibold">4 · 4 · 6 breathing</h2>
      <div
        className="grid size-40 place-items-center rounded-full bg-primary/20 transition-transform duration-1000 ease-in-out"
        style={{ transform: `scale(${running ? p.scale : 1})` }}
      >
        <div className="grid size-28 place-items-center rounded-full bg-primary/40">
          <span className="font-display text-3xl">{running ? left : "🌿"}</span>
        </div>
      </div>
      <p className="text-muted-foreground">
        {running ? p.label : "Three rounds is enough to settle a racing mind."}
      </p>
      <Button
        className="rounded-full"
        onClick={() => {
          setRunning((r) => !r);
          setPhase(0);
          setLeft(PHASES[0]!.secs);
        }}
      >
        {running ? "Stop" : "Start breathing"}
      </Button>
    </div>
  );
}

const COLORS = ["chart-1", "chart-2", "chart-3", "chart-4", "chart-5", "primary"];

function ColourTap() {
  const [popped, setPopped] = useState<number[]>([]);
  const cells = useMemo(() => Array.from({ length: 24 }, (_, i) => COLORS[i % COLORS.length]), []);

  return (
    <div className="glass-card rounded-3xl p-6">
      <h2 className="text-xl font-semibold">Colour pop</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        Tap every square. No score, no timer, no pressure — that's the whole point.
      </p>
      <div className="mt-5 grid grid-cols-6 gap-2">
        {cells.map((c, i) => (
          <button
            key={i}
            onClick={() => setPopped((p) => (p.includes(i) ? p.filter((x) => x !== i) : [...p, i]))}
            style={{ backgroundColor: `var(--color-${c})` }}
            className={`aspect-square rounded-xl transition-all duration-300 ${
              popped.includes(i) ? "scale-75 opacity-25" : "hover:scale-105"
            }`}
            aria-label={`colour ${i + 1}`}
          />
        ))}
      </div>
      {popped.length === cells.length && (
        <p className="mt-4 text-sm text-primary">All done. Notice your shoulders — drop them. 🌿</p>
      )}
    </div>
  );
}

function Relax() {
  const [affirm, setAffirm] = useState(0);

  return (
    <main className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="text-3xl font-bold sm:text-4xl">Calm Zone</h1>
      <p className="mt-2 text-muted-foreground">
        Before the next decision, give your mind two quiet minutes.
      </p>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <Breathing />

        <div className="glass-card grid content-center gap-5 rounded-3xl p-8 text-center">
          <h2 className="text-xl font-semibold">A thought for you</h2>
          <p className="font-display text-2xl leading-snug text-gradient">{AFFIRMATIONS[affirm]}</p>
          <Button
            variant="secondary"
            className="mx-auto rounded-full"
            onClick={() => setAffirm((a) => (a + 1) % AFFIRMATIONS.length)}
          >
            Another one
          </Button>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <ColourTap />

        <div className="glass-card rounded-3xl p-6">
          <h2 className="text-xl font-semibold">5-4-3-2-1 grounding</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            When your chest feels tight, name out loud:
          </p>
          <ul className="mt-4 grid gap-3 text-sm">
            {[
              "5 things you can see",
              "4 things you can touch",
              "3 things you can hear",
              "2 things you can smell",
              "1 thing you are grateful for",
            ].map((s, i) => (
              <li key={s} className="flex items-center gap-3 rounded-xl bg-secondary/60 px-4 py-3">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-primary text-xs text-primary-foreground">
                  {5 - i}
                </span>
                {s}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </main>
  );
}
