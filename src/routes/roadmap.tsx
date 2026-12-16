import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { STREAMS, STREAM_ORDER, loadResult, type StreamKey } from "@/lib/assessment";
import { downloadHtml } from "@/lib/report";

export const Route = createFileRoute("/roadmap")({
  head: () => ({
    meta: [
      { title: "Your career roadmap | Career Nexs" },
      {
        name: "description",
        content:
          "A phase-by-phase roadmap from Class 9 to your first job for every stream: science, medicine, commerce, creative, humanities and skilled trades.",
      },
      { property: "og:title", content: "Your career roadmap | Career Nexs" },
      { property: "og:description", content: "Class-wise steps, exams, skills and milestones." },
      { property: "og:url", content: "https://careernexs.lovable.app/roadmap" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://careernexs.lovable.app/roadmap" }],
  }),
  staticData: { sitemap: true },
  component: Roadmap,
});

function Roadmap() {
  const [active, setActive] = useState<StreamKey>("science");

  useEffect(() => {
    const r = loadResult();
    if (r) setActive(r.top);
  }, []);

  const stream = STREAMS[active];

  const download = () => {
    const html = `<!doctype html><html><head><meta charset="utf-8"><title>Roadmap — ${stream.name}</title>
<style>body{font-family:Georgia,serif;max-width:800px;margin:40px auto;padding:0 24px;line-height:1.65;color:#13251a}
h1{color:#14532d}h2{color:#166534;margin-top:28px}</style></head><body>
<h1>Career Nexs Roadmap — ${stream.name}</h1><p><em>${stream.tagline}</em></p>
${stream.roadmap.map((p) => `<h2>${p.phase}</h2><ul>${p.steps.map((s) => `<li>${s}</li>`).join("")}</ul>`).join("")}
<h2>Careers</h2><ul>${stream.careers.map((c) => `<li>${c}</li>`).join("")}</ul>
</body></html>`;
    downloadHtml(`CareerNexs-Roadmap-${stream.key}.html`, html);
  };

  return (
    <main className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="text-3xl font-bold sm:text-4xl">Roadmaps</h1>
      <p className="mt-2 text-muted-foreground">
        Pick any path and see exactly what to do, phase by phase. Use it as many times as you like.
      </p>

      <div className="no-print mt-6 flex flex-wrap gap-2">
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

      <div className="glass-card mt-8 rounded-3xl p-6 sm:p-8">
        <h2 className="text-2xl font-semibold">{stream.name}</h2>
        <p className="mt-2 text-muted-foreground">{stream.tagline}</p>

        <ol className="mt-8 grid gap-8 border-l border-border pl-6">
          {stream.roadmap.map((phase) => (
            <li key={phase.phase} className="relative">
              <span className="absolute -left-[31px] top-1.5 size-3 rounded-full bg-primary ring-4 ring-background" />
              <h3 className="text-lg font-semibold text-primary">{phase.phase}</h3>
              <ul className="mt-2 grid gap-1.5 text-sm text-muted-foreground">
                {phase.steps.map((s) => (
                  <li key={s}>— {s}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        <div className="no-print mt-8 flex flex-wrap gap-3">
          <Button className="rounded-full" onClick={download}>
            <Download className="mr-1.5 size-4" /> Download this roadmap
          </Button>
          <Button asChild variant="secondary" className="rounded-full">
            <Link to="/resources">See resources for this path</Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
