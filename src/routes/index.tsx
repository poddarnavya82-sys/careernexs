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
  UserRound,
} from "lucide-react";
import heroImg from "@/assets/hero-nexus.jpg";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Career Nexs — Student Stream & Career Guidance in India" },
      {
        name: "description",
        content:
          "Career Nexs (CareerNexs) helps Indian students explore Class 8–12 streams, interests, career paths, study roadmaps and free learning resources.",
      },
      { property: "og:title", content: "Career Nexs — Student Stream & Career Guidance in India" },
      {
        property: "og:description",
        content: "Explore streams, careers, roadmaps and free resources with Career Nexs.",
      },
      { property: "og:url", content: "https://careernexs.lovable.app/" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://careernexs.lovable.app/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebSite",
              "@id": "https://careernexs.lovable.app/#website",
              url: "https://careernexs.lovable.app/",
              name: "Career Nexs",
              alternateName: "CareerNexs",
              inLanguage: "en-IN",
            },
            {
              "@type": "Organization",
              "@id": "https://careernexs.lovable.app/#organization",
              url: "https://careernexs.lovable.app/",
              name: "Career Nexs",
              alternateName: "CareerNexs",
              logo: "https://careernexs.lovable.app/favicon.png",
              founder: { "@type": "Person", name: "Navya Poddar" },
            },
          ],
        }),
      },
    ],
  }),
  staticData: { sitemap: true },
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
      <section className="hero-scene celestial-field relative min-h-[calc(100svh-4rem)] overflow-hidden border-b border-border lg:min-h-[76svh]">
        <img
          src={heroImg}
          alt="An Indian student choosing between paths in law, civil services, science, technology, design and entrepreneurship"
          width={1408}
          height={1104}
          fetchPriority="high"
          className="absolute inset-0 size-full object-cover object-center"
        />
        <div className="hero-scrim absolute inset-0" />
        <div className="relative mx-auto flex min-h-[calc(100svh-4rem)] max-w-7xl items-end px-4 pb-7 pt-10 sm:pb-16 lg:min-h-[76svh] lg:items-center lg:pb-10 lg:pt-24">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-lg border border-primary/50 bg-background/70 px-3 py-1.5 text-xs font-bold uppercase text-primary backdrop-blur-md">
              <Sparkles className="size-3.5" /> Built in India · Class 8 to career
            </span>
            <h1 className="mt-4 text-3xl uppercase leading-[1.05] sm:mt-5 sm:text-6xl lg:text-7xl">
              Ask sharper questions. <span className="text-gradient">Build a bolder future.</span>
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-foreground/80 sm:mt-5 sm:text-lg">
              Discover the stream, skills and career path that fit how you think — then turn them
              into a clear roadmap with expert resources and a private AI mentor.
            </p>
            <div className="mt-5 flex flex-wrap gap-3 sm:mt-8">
              <Button asChild size="lg" className="text-sm sm:text-base">
                <Link to="/choose">
                  Find my direction <ArrowRight className="ml-1 size-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="secondary" className="text-sm sm:text-base">
                <Link to="/chat">Talk to Nexs</Link>
              </Button>
            </div>
            <p className="mt-3 flex items-center gap-2 text-[0.6875rem] text-foreground/65 sm:mt-4 sm:text-xs">
              <Download className="size-3.5" /> Free · No login · Download your personal report
            </p>
          </div>
        </div>
      </section>

      <section className="celestial-section mx-auto max-w-7xl px-4 py-16">
        <p className="text-xs font-bold uppercase text-primary">Your command centre</p>
        <h2 className="mt-2 text-2xl uppercase sm:text-3xl">Everything in one place</h2>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          Confusion usually comes from missing information, not missing talent.
        </p>
        <div className="bento-grid mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {features.map((f) => (
            <Link
              key={f.title}
              to={f.to}
              className="glass-card celestial-card group p-5 transition-transform hover:-translate-y-1 lg:col-span-2"
            >
              <span className="grid size-11 place-items-center rounded-xl bg-primary/15 text-primary">
                <f.icon className="size-5" strokeWidth={2.4} />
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

      <section className="border-y border-border/60 bg-card/30">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:py-16 lg:grid-cols-[1fr_auto] lg:items-center">
          <div className="flex items-start gap-5 sm:gap-7">
            <span className="grid size-16 shrink-0 place-items-center rounded-2xl border border-accent/50 bg-secondary text-primary sm:size-20">
              <UserRound className="size-8 sm:size-9" strokeWidth={1.6} />
            </span>
            <div>
              <p className="text-xs font-bold uppercase text-primary">Meet the founder</p>
              <h2 className="mt-2 text-2xl uppercase sm:text-3xl">Navya Poddar</h2>
              <p className="mt-2 max-w-2xl leading-relaxed text-muted-foreground">
                Founder, designer and developer of Career Nexs—building a more thoughtful way for
                people to explore their next steps.
              </p>
            </div>
          </div>
          <Button asChild size="lg" variant="outline" className="w-full sm:w-fit">
            <Link to="/founder">
              View founder profile <ArrowRight />
            </Link>
          </Button>
        </div>
      </section>

      <section className="celestial-section mx-auto max-w-7xl px-4 py-14">
        <div className="glass-card celestial-card p-6 sm:p-10">
          <p className="text-xs font-bold uppercase text-primary">The process</p>
          <h2 className="mt-2 text-2xl uppercase sm:text-3xl">How it works</h2>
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
          <Button asChild size="lg" className="mt-8">
            <Link to="/assessment">Begin — it takes 6 minutes</Link>
          </Button>
        </div>
      </section>
    </main>
  );
}
