import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Compass,
  MessageCircleHeart,
  Map,
  BookOpen,
  Sparkles,
  HeartHandshake,
  Download,
  ArrowRight,
} from "lucide-react";
import heroImg from "@/assets/hero.jpg";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Career Nexs — Discover your stream, talent and dream" },
      {
        name: "description",
        content:
          "A guided self-discovery assessment, AI mentor, personal roadmap, free courses and a bilingual parent guide for Indian students in Class 9-12 and beyond.",
      },
      { property: "og:title", content: "Career Nexs — Discover your stream, talent and dream" },
      {
        property: "og:description",
        content: "Assessment, AI mentor, roadmaps and free resources for Indian students.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

const features = [
  {
    icon: Compass,
    title: "Stream finder (Class 8–12)",
    body: "24 honest questions plus your own words, and you get the stream and subjects to pick.",
    to: "/assessment",
  },
  {
    icon: ArrowRight,
    title: "Career finder",
    body: "A separate section for the career itself — Law, IAS, Doctor, Software, CA, Design, Defence.",
    to: "/career",
  },
  {
    icon: Map,
    title: "A roadmap that fits you",
    body: "Phase by phase from Class 9 to your first job, built around your top stream.",
    to: "/roadmap",
  },
  {
    icon: MessageCircleHeart,
    title: "Nexs, your private AI friend",
    body: "Career mentor, silent listener, or planning agent. Nothing you say is judged.",
    to: "/chat",
  },
  {
    icon: BookOpen,
    title: "Free & paid resources",
    body: "NPTEL, SWAYAM, Skill India, NCERT, freeCodeCamp — curated for your path.",
    to: "/resources",
  },
  {
    icon: HeartHandshake,
    title: "Parent guide (EN + हिन्दी)",
    body: "A downloadable letter that helps parents support instead of pressure.",
    to: "/parents",
  },
  {
    icon: Sparkles,
    title: "Calm zone",
    body: "Breathing, grounding and tiny games for a mind that has been carrying too much.",
    to: "/relax",
  },
] as const;

function Home() {
  return (
    <main>
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-16 pt-12 lg:grid-cols-2 lg:pt-20">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 text-xs font-medium text-primary">
            <Sparkles className="size-3.5" /> Made in India for Class 9 → college
          </span>
          <h1 className="mt-5 text-4xl font-bold leading-[1.05] sm:text-5xl lg:text-6xl">
            Nobody asked you <span className="text-gradient">what you love.</span> We will.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Career Nexs helps you observe yourself, name your interests, and turn them into a
            stream, a skill and a dream — with a step-by-step roadmap, free courses and a
            confidential AI mentor who listens without judging.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" className="rounded-full text-base">
              <Link to="/choose">
                Choose stream or career <ArrowRight className="ml-1 size-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="secondary" className="rounded-full text-base">
              <Link to="/career">Career finder</Link>
            </Button>
            <Button asChild size="lg" variant="ghost" className="rounded-full text-base">
              <Link to="/chat">Talk to Nexs</Link>
            </Button>
          </div>
          <p className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
            <Download className="size-3.5" /> Free · No login · Your report downloads to your phone
          </p>
          <p className="mt-2 text-xs text-muted-foreground">
            Designed &amp; developed by <strong className="text-foreground">Navya Poddar</strong>
          </p>
        </div>

        <div className="relative">
          <div className="animate-float overflow-hidden rounded-3xl border border-border/70 shadow-glow">
            <img
              src={heroImg}
              alt="An Indian student standing at a crossroads of science, medicine, art, business and sports paths"
              width={1408}
              height={1104}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10">
        <h2 className="text-2xl font-semibold sm:text-3xl">Everything in one place</h2>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          Confusion usually comes from missing information, not missing talent.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <Link
              key={f.title}
              to={f.to}
              className="glass-card group rounded-2xl p-5 transition-transform hover:-translate-y-1"
            >
              <span className="grid size-11 place-items-center rounded-xl bg-primary/15 text-primary">
                <f.icon className="size-5" />
              </span>
              <h3 className="mt-4 text-lg font-semibold">{f.title}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{f.body}</p>
              <span className="mt-3 inline-flex items-center gap-1 text-sm text-primary opacity-0 transition-opacity group-hover:opacity-100">
                Open <ArrowRight className="size-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="glass-card rounded-3xl p-6 sm:p-10">
          <h2 className="text-2xl font-semibold sm:text-3xl">How it works</h2>
          <ol className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Observe yourself", "Answer 24 questions about what genuinely pulls you."],
              ["Get your stream", "See your interest map and the best-fit direction."],
              ["Follow the roadmap", "Class-wise steps, exams, skills and milestones."],
              ["Learn & download", "Free courses, plus a report you can keep and share."],
            ].map(([t, b], i) => (
              <li key={t}>
                <span className="font-display text-3xl text-primary">0{i + 1}</span>
                <h3 className="mt-1 text-base font-semibold">{t}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{b}</p>
              </li>
            ))}
          </ol>
          <Button asChild size="lg" className="mt-8 rounded-full">
            <Link to="/assessment">Begin — it takes 6 minutes</Link>
          </Button>
        </div>
      </section>
    </main>
  );
}
