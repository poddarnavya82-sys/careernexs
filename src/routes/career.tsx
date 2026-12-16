import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Check, Download, Printer, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { INTERESTS } from "@/lib/assessment";
import { downloadHtml, printHtml } from "@/lib/report";
import {
  CAREER_PREF_QUESTIONS,
  rankCareers,
  saveCareerResult,
  loadCareerResult,
  pathsFromIds,
  buildCareerReportHtml,
  type CareerPrefs,
  type CareerResult,
} from "@/lib/career-quiz";

export const Route = createFileRoute("/career")({
  head: () => ({
    meta: [
      { title: "Career finder — choose your career field | Career Nexs" },
      {
        name: "description",
        content:
          "Not a stream quiz. Answer questions about the life you want and get one specific career field — Law, IAS, Doctor, Software, CA, Design, Defence — with real exams and high-level resources.",
      },
      { property: "og:title", content: "Career finder | Career Nexs" },
      {
        property: "og:description",
        content: "Get a specific career field with its exams, milestones and serious resources.",
      },
      { property: "og:url", content: "https://careernexs.lovable.app/career" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://careernexs.lovable.app/career" }],
  }),
  staticData: { sitemap: true },
  component: CareerFinder,
});

const TOTAL_STEPS = 4;

function CareerFinder() {
  const [step, setStep] = useState(0);
  const [profile, setProfile] = useState({ name: "", stage: "Class 12" });
  const [interests, setInterests] = useState<string[]>([]);
  const [words, setWords] = useState("");
  const [prefs, setPrefs] = useState<CareerPrefs>({ patience: "", workWith: "", security: "" });
  const [result, setResult] = useState<CareerResult | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setResult(loadCareerResult());
    setReady(true);
  }, []);

  const toggle = (id: string) =>
    setInterests((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]));

  const finish = () => {
    const ranked = rankCareers(interests, words, prefs).slice(0, 3);
    const saved: CareerResult = {
      name: profile.name.trim() || "Student",
      stage: profile.stage,
      interests,
      words,
      prefs,
      topIds: ranked.map((r) => r.path.id),
      createdAt: new Date().toISOString(),
    };
    saveCareerResult(saved);
    setResult(saved);
    window.scrollTo({ top: 0 });
  };

  if (!ready) return <main className="mx-auto max-w-4xl px-4 py-20" />;

  if (result) {
    const paths = pathsFromIds(result.topIds);
    const html = buildCareerReportHtml(result, paths);
    const top = paths[0];

    return (
      <main className="mx-auto max-w-4xl px-4 py-10">
        <p className="text-sm text-muted-foreground">
          {result.name} · {result.stage} · Career finder
        </p>
        {top && (
          <>
            <h1 className="mt-1 text-3xl font-bold sm:text-4xl">
              Your career field is <span className="text-gradient">{top.name}</span>
            </h1>
            <p className="mt-3 text-lg text-muted-foreground">{top.why}</p>
          </>
        )}

        <div className="no-print mt-6 flex flex-wrap gap-3">
          <Button
            className="rounded-full"
            onClick={() => downloadHtml(`CareerNexs-Career-${result.name}.html`, html)}
          >
            <Download className="mr-1.5 size-4" /> Download career report
          </Button>
          <Button variant="secondary" className="rounded-full" onClick={() => printHtml(html)}>
            <Printer className="mr-1.5 size-4" /> Save as PDF
          </Button>
          <Button
            variant="ghost"
            className="rounded-full"
            onClick={() => {
              setResult(null);
              setStep(0);
            }}
          >
            Retake career finder
          </Button>
        </div>

        {paths.map((p, i) => (
          <section key={p.id} className="glass-card mt-8 rounded-3xl p-6 sm:p-8">
            <p className="text-xs uppercase tracking-wide text-muted-foreground">
              {i === 0 ? "Best fit" : `Also strong · option ${i + 1}`}
            </p>
            <h2 className="mt-1 text-2xl font-semibold">
              {p.emoji} {p.name}
            </h2>
            <p className="text-sm text-muted-foreground">{p.hindi}</p>
            <p className="mt-3 text-sm text-muted-foreground">{p.why}</p>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <h3 className="font-semibold">Entrance exams</h3>
                <ul className="mt-1.5 grid gap-1 text-sm text-muted-foreground">
                  {p.exams.map((e) => (
                    <li key={e}>• {e}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-semibold">Subjects that help</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">{p.subjects.join(" · ")}</p>
              </div>
            </div>

            <h3 className="mt-6 font-semibold">Your step-by-step plan</h3>
            <ol className="mt-3 grid gap-6 border-l border-border pl-6">
              {p.milestones.map((m) => (
                <li key={m.phase} className="relative">
                  <span className="absolute -left-[31px] top-1.5 size-3 rounded-full bg-primary ring-4 ring-background" />
                  <h4 className="font-semibold text-primary">{m.phase}</h4>
                  <ul className="mt-1.5 grid gap-1.5 text-sm text-muted-foreground">
                    {m.steps.map((s) => (
                      <li key={s}>— {s}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>

            <h3 className="mt-6 font-semibold">High-level resources</h3>
            <div className="mt-3 grid gap-3">
              {p.resources.map((r) => (
                <a
                  key={r.url + r.name}
                  href={r.url}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-2xl border border-border p-4 transition-colors hover:border-primary/60"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-medium">{r.name}</span>
                    <ExternalLink className="size-4 shrink-0 text-muted-foreground" />
                  </div>
                  <p className="mt-1 text-xs text-primary">
                    {r.type} · {r.kind}
                  </p>
                  <p className="mt-1.5 text-sm text-muted-foreground">{r.note}</p>
                </a>
              ))}
            </div>
          </section>
        ))}

        <div className="no-print mt-8 flex flex-wrap gap-3">
          <Button asChild variant="secondary" className="rounded-full">
            <Link to="/chat">Ask Nexs about this career</Link>
          </Button>
          <Button asChild variant="secondary" className="rounded-full">
            <Link to="/assessment">I still need to choose a stream</Link>
          </Button>
        </div>
      </main>
    );
  }

  const progress = Math.round((step / (TOTAL_STEPS - 1)) * 100);

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <Progress value={progress} className="h-2" />
      <p className="mt-2 text-xs text-muted-foreground">
        Career finder · step {step + 1} of {TOTAL_STEPS}
      </p>

      {step === 0 && (
        <div className="glass-card mt-6 rounded-3xl p-6 sm:p-8">
          <h1 className="text-3xl font-bold">Choose your career</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            This is not the stream quiz. Here we ask about the working life you want, and give you
            one specific field with its real exams.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="cname">Your name</Label>
              <Input
                id="cname"
                className="mt-1.5"
                placeholder="Navya"
                value={profile.name}
                onChange={(e) => setProfile({ ...profile, name: e.target.value })}
              />
            </div>
            <div>
              <Label htmlFor="cstage">Where are you right now?</Label>
              <Input
                id="cstage"
                className="mt-1.5"
                placeholder="Class 12 / Graduate / Working"
                value={profile.stage}
                onChange={(e) => setProfile({ ...profile, stage: e.target.value })}
              />
            </div>
          </div>
          <Button className="mt-7 rounded-full" size="lg" onClick={() => setStep(1)}>
            Start <ArrowRight className="ml-1 size-4" />
          </Button>
        </div>
      )}

      {step === 1 && (
        <div className="glass-card mt-6 rounded-3xl p-6 sm:p-8">
          <h1 className="text-2xl font-bold sm:text-3xl">Which work actually pulls you?</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Pick every one that feels true. कोई भी संख्या चुन सकते हैं।
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {INTERESTS.map((i) => {
              const active = interests.includes(i.id);
              return (
                <button
                  key={i.id}
                  onClick={() => toggle(i.id)}
                  className={`rounded-2xl border p-4 text-left transition-colors ${
                    active
                      ? "border-primary bg-primary/15 text-foreground"
                      : "border-border text-muted-foreground hover:border-primary/60 hover:text-foreground"
                  }`}
                >
                  <span className="text-lg">{i.emoji}</span>
                  <p className="mt-1 text-sm font-medium">{i.label}</p>
                  <p className="text-xs text-muted-foreground">{i.hindi}</p>
                </button>
              );
            })}
          </div>
          <div className="mt-7 flex justify-between">
            <Button variant="secondary" className="rounded-full" onClick={() => setStep(0)}>
              <ArrowLeft className="mr-1 size-4" /> Back
            </Button>
            <Button
              className="rounded-full"
              disabled={interests.length === 0}
              onClick={() => setStep(2)}
            >
              Continue <ArrowRight className="ml-1 size-4" />
            </Button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="glass-card mt-6 rounded-3xl p-6 sm:p-8">
          <h1 className="text-2xl font-bold sm:text-3xl">The life you want</h1>
          <div className="mt-6 grid gap-7">
            {CAREER_PREF_QUESTIONS.map((q) => (
              <div key={q.key}>
                <p className="font-medium">{q.q}</p>
                <p className="mt-1 text-sm text-muted-foreground">{q.hindi}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {q.options.map((o) => {
                    const active = prefs[q.key] === o.v;
                    return (
                      <button
                        key={o.v}
                        onClick={() => setPrefs({ ...prefs, [q.key]: o.v })}
                        className={`rounded-full border px-4 py-2 text-xs transition-colors sm:text-sm ${
                          active
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-border text-muted-foreground hover:border-primary/60 hover:text-foreground"
                        }`}
                      >
                        {o.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-7 flex justify-between">
            <Button variant="secondary" className="rounded-full" onClick={() => setStep(1)}>
              <ArrowLeft className="mr-1 size-4" /> Back
            </Button>
            <Button
              className="rounded-full"
              disabled={!prefs.patience || !prefs.workWith || !prefs.security}
              onClick={() => setStep(3)}
            >
              Continue <ArrowRight className="ml-1 size-4" />
            </Button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="glass-card mt-6 rounded-3xl p-6 sm:p-8">
          <h1 className="text-2xl font-bold sm:text-3xl">In your own words</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Name the job if you already have one in mind — lawyer, IAS, doctor, designer, army,
            startup. English, Hindi or Hinglish. This line counts the most.
          </p>
          <Textarea
            className="mt-5 min-h-32"
            placeholder="I want to become a lawyer / मुझे IAS बनना है..."
            value={words}
            onChange={(e) => setWords(e.target.value)}
          />
          <div className="mt-7 flex justify-between">
            <Button variant="secondary" className="rounded-full" onClick={() => setStep(2)}>
              <ArrowLeft className="mr-1 size-4" /> Back
            </Button>
            <Button size="lg" className="rounded-full" onClick={finish}>
              See my career <Check className="ml-1 size-4" />
            </Button>
          </div>
        </div>
      )}
    </main>
  );
}
