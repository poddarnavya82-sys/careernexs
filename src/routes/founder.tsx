import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ExternalLink,
  Mail,
  MailOpen,
  Quote,
  Sparkles,
  Hammer,
} from "lucide-react";
import mark from "@/assets/career-nexs-mark.png";
import portrait from "@/assets/navya-portrait.jpg";
import banner from "@/assets/navya-banner.jpg";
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
      { property: "og:url", content: "https://careernexs.lovable.app/founder" },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://careernexs.lovable.app/founder" }],
  }),
  staticData: { sitemap: true },
  component: Founder,
});

const storyCards = [
  {
    title: "The problem she refused to accept",
    body: "In too many Indian homes, streams and careers are chosen by marks, money or other people's opinions. Navya kept meeting bright students who were lost — not for lack of talent, but for lack of information. Career Nexs began as her answer to that.",
  },
  {
    title: "Designing guidance that cannot pressure",
    body: "She wrote the assessment brief herself: score only curiosity, energy and honest interest; never infer marks, gender, status or family expectation. Every result is explained in the open, with reasons — so the reasoning can be questioned, not hidden.",
  },
  {
    title: "Built with almost nothing",
    body: "No laptop. No funding. No team. Navya learned coding, AI and product design as she went, using free online tools, borrowed devices and every free hour she could find. Career Nexs exists because she refused to wait until she had 'the right setup'.",
  },
  {
    title: "She built for the human, not just the report",
    body: "Because career pressure burns students out, she added the Calm Zone: breathing, grounding, tiny games and a private listener. Most builders ship the feature. She shipped the person behind it too.",
  },
  {
    title: "Supported by family, guided by mentors-in-waiting",
    body: "Career Nexs is being built with the guidance and support of Navya's parents and guardians. She is now looking for mentors, a calm workspace, and supporters who believe a student's direction should not depend on marks or money.",
  },
] as const;

function Founder() {
  return (
    <main>
      {/* Hero — banner, portrait, name, story (same order as Aegis.AI) */}
      <section className="celestial-field border-b border-border/70">
        <div className="mx-auto max-w-4xl px-4 py-12 sm:py-16">
          <div className="glass-card celestial-card overflow-hidden rounded-3xl">
            <div className="relative">
              <img
                src={banner}
                alt="Navya Poddar — AI Product Architect, at her workspace"
                width={1536}
                height={512}
                className="h-40 w-full object-cover object-center sm:h-56 lg:h-64"
              />
              <img
                src={portrait}
                alt="Portrait of Navya Poddar"
                width={480}
                height={480}
                className="absolute -bottom-16 left-1/2 size-32 -translate-x-1/2 rounded-full border-4 border-primary/70 object-cover shadow-xl sm:size-40 sm:-bottom-20"
              />
              <div className="h-16 sm:h-20" />
            </div>

            <div className="px-5 pb-8 text-center sm:px-10">
              <span className="mt-2 inline-flex items-center gap-2 rounded-full border border-primary/50 bg-primary/10 px-4 py-1.5 text-[0.6875rem] font-bold uppercase tracking-wide text-primary sm:text-xs">
                <Sparkles className="size-3.5" />
                Young student founder · Designer · Developer
              </span>
              <h1 className="mt-4 text-4xl sm:text-5xl">Navya Poddar</h1>
              <p className="mt-2 text-sm font-semibold uppercase tracking-wide text-primary sm:text-base">
                AI Product Architect — Founder of Career Nexs
              </p>
              <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-muted-foreground">
                Navya Poddar is a young student founder and the sole designer and developer of
                Career Nexs — a career guidance platform built so students choose streams and
                careers from self-knowledge, not pressure. She conceived the idea, designed every
                screen, wrote the assessment logic and shipped the entire platform with no laptop
                and no funding, learning coding, AI and product design as she built.
              </p>
              <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Button asChild size="lg" className="w-full sm:w-fit">
                  <a href="https://navya-built-studio.vercel.app" target="_blank" rel="noreferrer">
                    <Hammer /> See what she built
                  </a>
                </Button>
                <Button asChild size="lg" variant="outline" className="w-full sm:w-fit">
                  <a href="mailto:navyapoddar918@gmail.com">
                    <MailOpen /> Support her journey
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quote */}
      <section className="mx-auto max-w-4xl px-4 py-12 sm:py-14">
        <figure className="glass-card celestial-card p-6 sm:p-10">
          <Quote className="size-8 text-primary" />
          <blockquote className="mt-4 text-xl leading-relaxed sm:text-2xl">
            “A classroom should be the one room where marks and money do not decide who you are.
            If the world cannot promise that yet, I will build a place that can.”
          </blockquote>
          <figcaption className="mt-4 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            — Navya Poddar, Founder of Career Nexs
          </figcaption>
        </figure>
      </section>

      {/* How Career Nexs was designed */}
      <section className="celestial-section mx-auto max-w-4xl px-4 pb-14">
        <h2 className="text-3xl sm:text-4xl">How Career Nexs was designed</h2>
        <div className="mt-7 grid gap-4">
          {storyCards.map((card) => (
            <article key={card.title} className="glass-card celestial-card p-6 sm:p-8">
              <h3 className="text-lg font-semibold text-primary sm:text-xl">{card.title}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{card.body}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Portrait gallery */}
      <section className="mx-auto grid max-w-4xl gap-4 px-4 pb-14 sm:grid-cols-2">
        <div className="glass-card celestial-card flex flex-col items-center justify-end overflow-hidden p-0">
          <img
            src={portrait}
            alt="Navya Poddar"
            width={480}
            height={480}
            loading="lazy"
            className="size-48 rounded-full border-4 border-primary/60 object-cover sm:size-56"
          />
          <div className="p-6 text-center">
            <p className="font-display text-3xl text-gradient">NAVYA PODDAR</p>
            <p className="mt-1 text-sm text-muted-foreground">AI Product Architect</p>
          </div>
        </div>
        <div className="glass-card celestial-card flex flex-col items-center justify-center gap-5 p-8 text-center">
          <img src={mark} alt="Career Nexs emblem" className="size-24 object-contain sm:size-28" />
          <div>
            <p className="font-display text-3xl uppercase">
              Career <span className="text-gradient">Nexs</span>
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              Founded, designed &amp; developed by Navya Poddar
            </p>
          </div>
          <Button asChild variant="outline" className="w-fit">
            <Link to="/">
              Explore the platform <ArrowRight />
            </Link>
          </Button>
        </div>
      </section>

      {/* Support a young founder */}
      <section className="border-y border-border/60 bg-card/30">
        <div className="mx-auto max-w-4xl px-4 py-14">
          <div className="glass-card celestial-card p-6 text-center sm:p-10">
            <h2 className="text-3xl sm:text-4xl">Support a young founder</h2>
            <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-muted-foreground">
              Navya is building Career Nexs in public with no laptop, no funding and no team —
              just a phone, borrowed devices and free online tools. She is looking for mentors, a
              calm workspace, and small supporters who believe every student deserves direction.
              If her work moves you, share it, mentor her, or help her keep building.
            </p>
            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button asChild size="lg" className="w-full sm:w-fit">
                <a href="mailto:navyapoddar918@gmail.com">
                  <Mail /> Become a mentor or supporter
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="w-full sm:w-fit">
                <a href="https://navya-built-studio.vercel.app" target="_blank" rel="noreferrer">
                  Visit her studio <ExternalLink />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
