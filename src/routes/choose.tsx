import { createFileRoute, Link } from "@tanstack/react-router";
import { Compass, Briefcase, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/choose")({
  head: () => ({
    meta: [
      { title: "Stream or career? Start here | Career Nexs" },
      {
        name: "description",
        content:
          "Two separate guided sections for Indian students: choose your Class 11 stream (Class 8-12), or choose the actual career field you want to build your life around.",
      },
      { property: "og:title", content: "Stream or career? Start here | Career Nexs" },
      {
        property: "og:description",
        content: "One section for choosing a stream, one for choosing a career. Very different questions, very different answers.",
      },
      { property: "og:url", content: "https://careernexs.lovable.app/choose" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://careernexs.lovable.app/choose" }],
  }),
  staticData: { sitemap: true },
  component: Choose,
});

function Choose() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-12">
      <h1 className="text-3xl font-bold sm:text-4xl">
        What do you want to decide <span className="text-gradient">today</span>?
      </h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">
        A stream is what you study in Class 11 and 12. A career is the work you actually do for
        years. They are not the same question, so we ask them separately.
        <br />
        <span className="text-sm">
          स्ट्रीम = 11वीं-12वीं में क्या पढ़ेंगे। करियर = ज़िंदगी में क्या काम करेंगे।
        </span>
      </p>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <Link
          to="/assessment"
          className="glass-card group rounded-3xl p-7 transition-transform hover:-translate-y-1"
        >
          <span className="grid size-12 place-items-center rounded-2xl bg-primary/15 text-primary">
            <Compass className="size-6" />
          </span>
          <h2 className="mt-5 text-2xl font-semibold">Choose my stream</h2>
          <p className="text-sm text-primary">For Class 8 to 12 · स्ट्रीम चुनें</p>
          <p className="mt-3 text-sm text-muted-foreground">
            24 honest questions plus your own words. You get your best-fit stream — Science,
            Medical, Commerce, Creative, Humanities or Skilled Trades — with the exact subjects to
            pick, a class-wise roadmap and a downloadable report for your parents.
          </p>
          <ul className="mt-4 grid gap-1.5 text-sm text-muted-foreground">
            <li>• Subject combination for Class 11</li>
            <li>• Interest map across all six streams</li>
            <li>• Board-level roadmap and school resources</li>
          </ul>
          <span className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-primary">
            Start the stream finder <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </span>
        </Link>

        <Link
          to="/career"
          className="glass-card group rounded-3xl p-7 transition-transform hover:-translate-y-1"
        >
          <span className="grid size-12 place-items-center rounded-2xl bg-primary/15 text-primary">
            <Briefcase className="size-6" />
          </span>
          <h2 className="mt-5 text-2xl font-semibold">Choose my career</h2>
          <p className="text-sm text-primary">Class 10 onward, graduates & adults · करियर चुनें</p>
          <p className="mt-3 text-sm text-muted-foreground">
            A different set of questions — about the life you want, not the subjects you like. You
            get one specific field: Law, IAS, Doctor, Software & AI, CA & Finance, Design, Defence
            and more, with its real entrance exams and high-level resources.
          </p>
          <ul className="mt-4 grid gap-1.5 text-sm text-muted-foreground">
            <li>• 15 real career fields, ranked for you</li>
            <li>• Actual exams: CLAT, UPSC, NEET, JEE, CA Foundation…</li>
            <li>• Serious resources — official bodies, LinkedIn mentors, top courses</li>
          </ul>
          <span className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-primary">
            Start the career finder <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </span>
        </Link>
      </div>

      <p className="mt-8 text-sm text-muted-foreground">
        Not sure? Class 8–10 students should do the stream finder first. If you already know what
        work excites you, go straight to the career finder.
      </p>
    </main>
  );
}
