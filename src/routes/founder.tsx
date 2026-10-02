import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BriefcaseBusiness,
  ExternalLink,
  Compass,
  Mail,
  Map,
  BookOpen,
} from "lucide-react";
import mark from "@/assets/career-nexs-mark.png";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/founder")({
  head: () => ({
    meta: [
      { title: "Navya Poddar — Founder of Career Nexs" },
      {
        name: "description",
        content:
          "Meet Navya Poddar, the student founder, designer and developer behind Career Nexs, and explore opportunities to work together.",
      },
      { property: "og:title", content: "Navya Poddar — Founder of Career Nexs" },
      {
        property: "og:description",
        content:
          "The story and work of Navya Poddar, founder, designer and developer of Career Nexs.",
      },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Founder,
});

const workAreas = [
  {
    icon: Compass,
    title: "Stream & career discovery",
    body: "Separate guidance helps people explore school streams and specific careers.",
  },
  {
    icon: Map,
    title: "Personal roadmaps",
    body: "Practical next steps connect interests with learning and career exploration.",
  },
  {
    icon: BookOpen,
    title: "Useful resources",
    body: "Curated learning links help students take their next step with more confidence.",
  },
] as const;

function Founder() {
  return (
    <main>
      <section className="celestial-field relative overflow-hidden border-b border-border/70">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:py-16 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:py-20">
          <div>
            <p className="text-xs font-bold uppercase text-primary">The person behind Career Nexs</p>
            <h1 className="mt-4 text-5xl leading-tight sm:text-7xl">
              Navya <span className="text-gradient">Poddar</span>
            </h1>
            <p className="mt-3 text-sm font-semibold uppercase text-muted-foreground">
              Founder · Designer · Developer
            </p>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Navya designed and developed Career Nexs to help young people explore their interests,
              understand their options and find a direction that feels like their own.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" className="w-full sm:w-fit">
                <a href="mailto:navyapoddar918@gmail.com">
                  <Mail /> Contact Navya
                </a>
              </Button>
              <Button asChild size="lg" variant="secondary" className="w-full sm:w-fit">
                <a
                  href="https://navya-built-studio.vercel.app"
                  target="_blank"
                  rel="noreferrer"
                >
                  Visit her studio <ExternalLink />
                </a>
              </Button>
            </div>
          </div>

          <div className="glass-card celestial-card relative mx-auto flex min-h-72 w-full max-w-md flex-col justify-between p-6 sm:min-h-80 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase text-primary">Founder profile</p>
                <h2 className="mt-2 text-3xl">Navya Poddar</h2>
              </div>
              <img src={mark} alt="Career Nexs emblem" className="size-16 object-contain sm:size-20" />
            </div>
            <div className="mt-10">
              <p className="font-display text-7xl leading-none text-gradient sm:text-8xl">NP</p>
              <p className="mt-4 text-sm text-muted-foreground">Designer · Developer · Founder</p>
            </div>
            <Button asChild variant="outline" className="mt-7 w-fit">
              <Link to="/choose">
                Explore the product <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="celestial-section mx-auto max-w-7xl px-4 py-14 sm:py-16">
        <p className="text-xs font-bold uppercase text-primary">What she built</p>
        <h2 className="mt-2 max-w-3xl text-3xl sm:text-4xl">Career guidance that starts with the person.</h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
          Career Nexs brings stream discovery, career exploration and practical learning guidance
          together in one place.
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {workAreas.map((area) => (
            <article key={area.title} className="glass-card celestial-card p-6">
              <span className="grid size-11 place-items-center rounded-xl bg-primary/15 text-primary">
                <area.icon className="size-5" />
              </span>
              <h3 className="mt-5 text-xl">{area.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{area.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-border/60 bg-card/30">
        <div className="mx-auto max-w-4xl px-4 py-14 text-center sm:py-16">
        <BriefcaseBusiness className="mx-auto size-9 text-primary" />
        <p className="mt-4 text-xs font-bold uppercase text-primary">Work with Navya</p>
        <h2 className="mt-2 text-3xl sm:text-4xl">Have an opportunity or an idea?</h2>
        <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-muted-foreground">
          For hiring, collaborations or a conversation about her work, reach out directly or visit
          Navya’s studio.
        </p>
        <div className="mt-7 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
          <Button asChild size="lg">
            <a href="mailto:navyapoddar918@gmail.com">
              <Mail /> navyapoddar918@gmail.com
            </a>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href="https://navya-built-studio.vercel.app" target="_blank" rel="noreferrer">
              navya-built-studio.vercel.app <ExternalLink />
            </a>
          </Button>
        </div>
        </div>
      </section>
    </main>
  );
}