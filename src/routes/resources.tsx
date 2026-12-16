import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ExternalLink } from "lucide-react";
import { STREAMS, STREAM_ORDER, loadResult, type StreamKey } from "@/lib/assessment";

export const Route = createFileRoute("/resources")({
  head: () => ({
    meta: [
      { title: "Free & paid courses for Indian students | Career Nexs" },
      {
        name: "description",
        content:
          "Curated free resources — NPTEL, SWAYAM, NCERT, Skill India, freeCodeCamp, Khan Academy — plus worthwhile paid courses for every career path.",
      },
      { property: "og:title", content: "Free & paid courses for Indian students | Career Nexs" },
      { property: "og:description", content: "Curated learning resources for every stream." },
      { property: "og:url", content: "https://careernexs.lovable.app/resources" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://careernexs.lovable.app/resources" }],
  }),
  staticData: { sitemap: true },
  component: Resources,
});

const UNIVERSAL = [
  {
    name: "NPTEL & SWAYAM",
    url: "https://swayam.gov.in",
    note: "Free IIT/IISc courses with certificates.",
  },
  {
    name: "NCERT textbooks",
    url: "https://ncert.nic.in/textbook.php",
    note: "Free official PDFs, all classes.",
  },
  {
    name: "Khan Academy (Hindi too)",
    url: "https://www.khanacademy.org",
    note: "Maths, science, and test prep.",
  },
  {
    name: "Skill India Digital",
    url: "https://www.skillindiadigital.gov.in",
    note: "Government skill certifications.",
  },
  {
    name: "National Scholarship Portal",
    url: "https://scholarships.gov.in",
    note: "Every central scholarship in one place.",
  },
  {
    name: "Buddy4Study",
    url: "https://www.buddy4study.com",
    note: "Private + state scholarships for students.",
  },
];

function Resources() {
  const [active, setActive] = useState<StreamKey>("science");

  useEffect(() => {
    const r = loadResult();
    if (r) setActive(r.top);
  }, []);

  const stream = STREAMS[active];

  return (
    <main className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="text-3xl font-bold sm:text-4xl">Courses & resources</h1>
      <p className="mt-2 text-muted-foreground">
        Money should never decide your future. Free options come first.
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        {STREAM_ORDER.map((k) => (
          <button
            key={k}
            onClick={() => setActive(k)}
            className={`rounded-full border px-4 py-2 text-sm transition-colors ${
              active === k
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border text-muted-foreground hover:text-foreground"
            }`}
          >
            {STREAMS[k].emoji} {STREAMS[k].name.split(",")[0]}
          </button>
        ))}
      </div>

      <section className="mt-8 grid gap-4">
        {stream.resources.map((r) => (
          <a
            key={r.name}
            href={r.url}
            target="_blank"
            rel="noreferrer"
            className="glass-card flex items-start justify-between gap-4 rounded-2xl p-5 transition-transform hover:-translate-y-0.5"
          >
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-lg font-semibold">{r.name}</h2>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs ${
                    r.type === "Free"
                      ? "bg-primary/15 text-primary"
                      : r.type === "Freemium"
                        ? "bg-accent/20 text-accent"
                        : "bg-secondary text-secondary-foreground"
                  }`}
                >
                  {r.type}
                </span>
              </div>
              <p className="mt-1.5 text-sm text-muted-foreground">{r.note}</p>
            </div>
            <ExternalLink className="mt-1 size-4 shrink-0 text-muted-foreground" />
          </a>
        ))}
      </section>

      <h2 className="mt-12 text-2xl font-semibold">Useful for everyone</h2>
      <section className="mt-4 grid gap-3 sm:grid-cols-2">
        {UNIVERSAL.map((r) => (
          <a
            key={r.name}
            href={r.url}
            target="_blank"
            rel="noreferrer"
            className="glass-card rounded-2xl p-4 transition-transform hover:-translate-y-0.5"
          >
            <h3 className="font-semibold">{r.name}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{r.note}</p>
          </a>
        ))}
      </section>
    </main>
  );
}
