import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BriefcaseBusiness,
  ExternalLink,
  Lightbulb,
  Mail,
  Rocket,
  Sparkles,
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

const strengths = [
  {
    icon: Lightbulb,
    title: "Ideas with a purpose",
    body: "Navya starts with a real problem and shapes the product around the people who need it most.",
  },
  {
    icon: Sparkles,
    title: "Design that feels human",
    body: "She cares about clear journeys, thoughtful details and experiences that make difficult choices feel less overwhelming.",
  },
  {
    icon: Rocket,
    title: "Building from start to finish",
    body: "From the first concept to the interface and working experience, she turns an idea into something people can use.",
  },
] as const;

function Founder() {
  return (
    <main>
      <section className="celestial-field relative overflow-hidden border-b border-border/70">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:py-20 lg:grid-cols-[1fr_0.72fr] lg:items-center lg:py-24">
          <div>
            <p className="text-xs font-bold uppercase text-primary">Founder · Designer · Developer</p>
            <h1 className="mt-4 text-4xl uppercase leading-tight sm:text-6xl">
              Navya <span className="text-gradient">Poddar</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              A student founder building thoughtful digital products around problems she believes
              deserve better answers. Navya conceived, designed and developed Career Nexs to help
              young people find direction without pressure or judgment.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <a href="mailto:navyapoddar918@gmail.com">
                  <Mail /> Contact Navya
                </a>
              </Button>
              <Button asChild size="lg" variant="secondary">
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

          <div className="glass-card celestial-card mx-auto w-full max-w-md p-7 sm:p-9">
            <img
              src={mark}
              alt="Career Nexs emblem"
              className="size-24 object-contain"
            />
            <p className="mt-7 text-xs font-bold uppercase text-primary">Currently building</p>
            <h2 className="mt-2 text-3xl uppercase">Career Nexs</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              A career-discovery platform for Indian students, graduates and adults—with separate
              stream and career guidance, personal roadmaps, learning resources and Nexs AI.
            </p>
            <Button asChild variant="outline" className="mt-6">
              <Link to="/choose">
                Explore the product <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="celestial-section mx-auto max-w-7xl px-4 py-16">
        <p className="text-xs font-bold uppercase text-primary">How she builds</p>
        <h2 className="mt-2 text-3xl uppercase sm:text-4xl">Curious enough to ask. Bold enough to build.</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {strengths.map((strength) => (
            <article key={strength.title} className="glass-card celestial-card p-6">
              <span className="grid size-11 place-items-center rounded-xl bg-primary/15 text-primary">
                <strength.icon className="size-5" />
              </span>
              <h3 className="mt-5 text-xl">{strength.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{strength.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-border/60 bg-card/30">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase text-primary">Her reason for building</p>
            <h2 className="mt-2 text-3xl uppercase sm:text-4xl">Direction should not depend on privilege.</h2>
            <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">
              Career Nexs began with a simple observation: many capable students are asked to make
              life-changing choices before anyone asks what they enjoy, how they think or what kind
              of future they want. Navya built a place where those questions come first.
            </p>
          </div>
          <blockquote className="glass-card celestial-card p-7 sm:p-9">
            <span className="font-display text-5xl leading-none text-primary">“</span>
            <p className="mt-2 text-xl leading-relaxed text-foreground sm:text-2xl">
              Every student deserves the chance to understand their strengths before the world
              decides their path for them.
            </p>
            <footer className="mt-5 text-sm font-semibold uppercase text-muted-foreground">
              Navya Poddar · Founder, Career Nexs
            </footer>
          </blockquote>
        </div>
      </section>

      <section className="celestial-section mx-auto max-w-4xl px-4 py-16 text-center">
        <BriefcaseBusiness className="mx-auto size-9 text-primary" />
        <p className="mt-4 text-xs font-bold uppercase text-primary">Work with Navya</p>
        <h2 className="mt-2 text-3xl uppercase sm:text-4xl">Have an opportunity or an idea?</h2>
        <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-muted-foreground">
          For hiring, collaborations, mentorship or product conversations, contact Navya directly
          or visit her studio to explore more of her work.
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
      </section>
    </main>
  );
}