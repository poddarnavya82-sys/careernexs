import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { QUESTIONS, INTERESTS, scoreAnswers, saveResult } from "@/lib/assessment";

export const Route = createFileRoute("/assessment")({
  head: () => ({
    meta: [
      { title: "Self-discovery assessment | Career Nexs" },
      {
        name: "description",
        content:
          "Answer 24 honest questions about what you love and how you think, and get your best-fit stream, careers and roadmap.",
      },
      { property: "og:title", content: "Self-discovery assessment | Career Nexs" },
      {
        property: "og:description",
        content: "Find your stream and talent in six minutes.",
      },
      { property: "og:url", content: "https://careernexs.lovable.app/assessment" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://careernexs.lovable.app/assessment" }],
  }),
  staticData: { sitemap: true },
  component: Assessment,
});

const SCALE = [
  { v: 1, label: "Not me" },
  { v: 2, label: "Rarely" },
  { v: 3, label: "Sometimes" },
  { v: 4, label: "Often" },
  { v: 5, label: "Totally me" },
];

const PER_PAGE = 4;
const pages = Math.ceil(QUESTIONS.length / PER_PAGE);

function Assessment() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0); // 0 intro, 1 interests, 2..pages+1 questions, pages+2 words
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [interests, setInterests] = useState<string[]>([]);
  const [profile, setProfile] = useState({
    name: "",
    grade: "Class 10",
    dream: "",
    loves: "",
    struggles: "",
  });

  const total = pages + 3;
  const progress = Math.round((step / (total - 1)) * 100);

  const toggleInterest = (id: string) =>
    setInterests((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]));

  const finish = () => {
    const { scores, top, second } = scoreAnswers(
      answers,
      interests,
      `${profile.dream} ${profile.loves}`,
    );
    saveResult({
      ...profile,
      name: profile.name.trim() || "Student",
      interests,
      scores,
      top,
      second,
      createdAt: new Date().toISOString(),
    });
    navigate({ to: "/results" });
  };

  const pageQuestions =
    step >= 2 && step <= pages + 1
      ? QUESTIONS.slice((step - 2) * PER_PAGE, (step - 1) * PER_PAGE)
      : [];
  const pageComplete = pageQuestions.every((q) => answers[q.id] !== undefined);

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <Progress value={progress} className="h-2" />
      <p className="mt-2 text-xs text-muted-foreground">
        Step {step + 1} of {total}
      </p>

      {step === 0 && (
        <div className="glass-card mt-6 rounded-3xl p-6 sm:p-8">
          <h1 className="text-3xl font-bold">First, tell us who you are</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Nothing here is stored on any server. It stays on your own device.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="name">Your name</Label>
              <Input
                id="name"
                className="mt-1.5"
                placeholder="Navya"
                value={profile.name}
                onChange={(e) => setProfile({ ...profile, name: e.target.value })}
              />
            </div>
            <div>
              <Label htmlFor="grade">Class / stage</Label>
              <Input
                id="grade"
                className="mt-1.5"
                placeholder="Class 10"
                value={profile.grade}
                onChange={(e) => setProfile({ ...profile, grade: e.target.value })}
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
          <h1 className="text-2xl font-bold sm:text-3xl">What genuinely excites you?</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Pick everything that pulls you — this counts the most in your result.
            <br />
            <span className="text-xs">जो भी आपको सच में पसंद है, वो चुनें।</span>
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {INTERESTS.map((i) => {
              const active = interests.includes(i.id);
              return (
                <button
                  key={i.id}
                  onClick={() => toggleInterest(i.id)}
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

      {step >= 2 && step <= pages + 1 && (
        <div className="mt-6 grid gap-4">
          {pageQuestions.map((q) => (
            <div key={q.id} className="glass-card rounded-2xl p-5">
              <p className="font-medium">{q.text}</p>
              <p className="mt-1 text-sm text-muted-foreground">{q.hindi}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {SCALE.map((s) => {
                  const active = answers[q.id] === s.v;
                  return (
                    <button
                      key={s.v}
                      onClick={() => setAnswers({ ...answers, [q.id]: s.v })}
                      className={`rounded-full border px-3.5 py-2 text-xs transition-colors sm:text-sm ${
                        active
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border text-muted-foreground hover:border-primary/60 hover:text-foreground"
                      }`}
                    >
                      {s.label}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          <div className="mt-2 flex justify-between">
            <Button variant="secondary" className="rounded-full" onClick={() => setStep(step - 1)}>
              <ArrowLeft className="mr-1 size-4" /> Back
            </Button>
            <Button
              className="rounded-full"
              disabled={!pageComplete}
              onClick={() => setStep(step + 1)}
            >
              Continue <ArrowRight className="ml-1 size-4" />
            </Button>
          </div>
        </div>
      )}

      {step === pages + 2 && (
        <div className="glass-card mt-6 rounded-3xl p-6 sm:p-8">
          <h1 className="text-2xl font-bold sm:text-3xl">Now, in your own words</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Write freely — English, Hindi or Hinglish. This part matters most.
          </p>
          <div className="mt-6 grid gap-5">
            <div>
              <Label htmlFor="dream">If money and marks did not matter, what would you do?</Label>
              <Textarea
                id="dream"
                className="mt-1.5 min-h-24"
                value={profile.dream}
                onChange={(e) => setProfile({ ...profile, dream: e.target.value })}
              />
            </div>
            <div>
              <Label htmlFor="loves">What activity makes you forget time?</Label>
              <Textarea
                id="loves"
                className="mt-1.5 min-h-24"
                value={profile.loves}
                onChange={(e) => setProfile({ ...profile, loves: e.target.value })}
              />
            </div>
            <div>
              <Label htmlFor="struggles">What feels heavy or confusing right now?</Label>
              <Textarea
                id="struggles"
                className="mt-1.5 min-h-24"
                value={profile.struggles}
                onChange={(e) => setProfile({ ...profile, struggles: e.target.value })}
              />
            </div>
          </div>
          <div className="mt-7 flex justify-between">
            <Button variant="secondary" className="rounded-full" onClick={() => setStep(step - 1)}>
              <ArrowLeft className="mr-1 size-4" /> Back
            </Button>
            <Button size="lg" className="rounded-full" onClick={finish}>
              See my result <Check className="ml-1 size-4" />
            </Button>
          </div>
        </div>
      )}
    </main>
  );
}
