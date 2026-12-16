import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Download, Printer, Map, BookOpen, MessageCircleHeart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { STREAMS, STREAM_ORDER, loadResult, type AssessmentResult } from "@/lib/assessment";
import { buildReportHtml, downloadHtml, printHtml } from "@/lib/report";

export const Route = createFileRoute("/results")({
  head: () => ({
    meta: [
      { title: "My career report | Career Nexs" },
      {
        name: "description",
        content:
          "Your personal interest map, best-fit stream, strengths, careers and a downloadable career report.",
      },
      { property: "og:title", content: "My career report | Career Nexs" },
      { property: "og:description", content: "Your best-fit stream, strengths and careers." },
      { property: "og:type", content: "website" },
      { name: "robots", content: "noindex, follow" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  staticData: { sitemap: false },
  component: Results,
});

function Results() {
  const [result, setResult] = useState<AssessmentResult | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setResult(loadResult());
    setReady(true);
  }, []);

  if (!ready) return <main className="mx-auto max-w-4xl px-4 py-20" />;

  if (!result) {
    return (
      <main className="mx-auto max-w-2xl px-4 py-20 text-center">
        <h1 className="text-3xl font-bold">No report yet</h1>
        <p className="mt-3 text-muted-foreground">
          Take the 6-minute assessment and your personal report will appear here.
        </p>
        <Button asChild size="lg" className="mt-6 rounded-full">
          <Link to="/assessment">Start assessment</Link>
        </Button>
      </main>
    );
  }

  const top = STREAMS[result.top];
  const second = STREAMS[result.second];
  const html = buildReportHtml(result);

  return (
    <main className="mx-auto max-w-4xl px-4 py-10">
      <p className="text-sm text-muted-foreground">
        {result.name} · {result.grade}
      </p>
      <h1 className="mt-1 text-3xl font-bold sm:text-4xl">
        Your best fit is <span className="text-gradient">{top.name}</span>
      </h1>
      <p className="mt-3 text-lg text-muted-foreground">{top.tagline}</p>

      <div className="no-print mt-6 flex flex-wrap gap-3">
        <Button
          className="rounded-full"
          onClick={() => downloadHtml(`CareerNexs-${result.name}.html`, html)}
        >
          <Download className="mr-1.5 size-4" /> Download report
        </Button>
        <Button variant="secondary" className="rounded-full" onClick={() => printHtml(html)}>
          <Printer className="mr-1.5 size-4" /> Save as PDF
        </Button>
        <Button asChild variant="secondary" className="rounded-full">
          <Link to="/roadmap">
            <Map className="mr-1.5 size-4" /> My roadmap
          </Link>
        </Button>
      </div>

      <section className="glass-card mt-8 rounded-3xl p-6">
        <h2 className="text-xl font-semibold">Your interest map</h2>
        <div className="mt-5 grid gap-4">
          {STREAM_ORDER.map((k) => (
            <div key={k}>
              <div className="flex items-center justify-between text-sm">
                <span className={k === result.top ? "font-semibold text-primary" : ""}>
                  {STREAMS[k].emoji} {STREAMS[k].name}
                </span>
                <span className="text-muted-foreground">{result.scores[k]}%</span>
              </div>
              <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-secondary">
                <div
                  className="h-full rounded-full bg-primary transition-all"
                  style={{ width: `${result.scores[k]}%` }}
                />
              </div>
            </div>
          ))}
        </div>
        <p className="mt-5 text-sm text-muted-foreground">
          Your second direction is <strong className="text-foreground">{second.name}</strong>.
          Careers that blend both are often where students shine the most.
        </p>
      </section>

      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        <section className="glass-card rounded-3xl p-6">
          <h2 className="text-xl font-semibold">Strengths we noticed</h2>
          <ul className="mt-3 grid gap-2 text-sm text-muted-foreground">
            {top.strengths.map((s) => (
              <li key={s}>• {s}</li>
            ))}
          </ul>
          <h3 className="mt-5 font-semibold">Subjects to pick</h3>
          <p className="mt-1.5 text-sm text-muted-foreground">{top.subjects.join(" · ")}</p>
        </section>

        <section className="glass-card rounded-3xl p-6">
          <h2 className="text-xl font-semibold">Careers to explore</h2>
          <ul className="mt-3 grid gap-2 text-sm text-muted-foreground">
            {top.careers.map((c) => (
              <li key={c}>• {c}</li>
            ))}
          </ul>
        </section>
      </div>

      {(result.dream || result.loves || result.struggles) && (
        <section className="glass-card mt-6 rounded-3xl p-6">
          <h2 className="text-xl font-semibold">In your own words</h2>
          <div className="mt-4 grid gap-4 text-sm">
            {result.dream && (
              <p>
                <span className="text-muted-foreground">Dream: </span>
                {result.dream}
              </p>
            )}
            {result.loves && (
              <p>
                <span className="text-muted-foreground">Loves: </span>
                {result.loves}
              </p>
            )}
            {result.struggles && (
              <p>
                <span className="text-muted-foreground">Feels heavy: </span>
                {result.struggles}
              </p>
            )}
          </div>
        </section>
      )}

      <div className="no-print mt-8 flex flex-wrap gap-3">
        <Button asChild variant="secondary" className="rounded-full">
          <Link to="/resources">
            <BookOpen className="mr-1.5 size-4" /> Courses & free resources
          </Link>
        </Button>
        <Button asChild variant="secondary" className="rounded-full">
          <Link to="/chat">
            <MessageCircleHeart className="mr-1.5 size-4" /> Ask Nexs about this
          </Link>
        </Button>
        <Button asChild variant="ghost" className="rounded-full">
          <Link to="/assessment">Retake assessment</Link>
        </Button>
      </div>
    </main>
  );
}
