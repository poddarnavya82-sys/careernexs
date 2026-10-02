import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import mark from "@/assets/career-nexs-mark.png";
import { Button } from "@/components/ui/button";

const links = [
  { to: "/choose", label: "Start here" },
  { to: "/assessment", label: "Stream finder" },
  { to: "/career", label: "Career finder" },
  { to: "/results", label: "My Report" },
  { to: "/roadmap", label: "Roadmap" },
  { to: "/progress", label: "My Progress" },
  { to: "/resources", label: "Resources" },
  { to: "/chat", label: "Nexs AI" },
  { to: "/relax", label: "Calm Zone" },
  { to: "/parents", label: "Parents" },
  { to: "/founder", label: "Founder" },
] as const;

export function SiteNav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="no-print sticky top-0 z-50 border-b border-border/70 bg-background/90 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5">
        <Link to="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <img src={mark} alt="Career Nexs emblem" className="size-11 object-contain" />
          <span className="font-display text-base uppercase sm:text-lg">
            Career <span className="text-primary">Nexs</span>
          </span>
        </Link>

        <div className="hidden items-center gap-0.5 xl:flex">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="rounded-lg px-2.5 py-2 text-xs font-semibold text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground [&.active]:bg-secondary [&.active]:text-primary"
            >
              {l.label}
            </Link>
          ))}
        </div>

        <Button
          variant="outline"
          size="icon"
          className="xl:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </Button>
      </nav>

      {open && (
        <div className="grid gap-1 border-t border-border/60 px-4 pb-4 pt-2 xl:hidden">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground [&.active]:bg-secondary [&.active]:text-primary"
            >
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="no-print mt-24 border-t border-border/60 bg-card/30 py-10 text-center text-sm text-muted-foreground">
      <img src={mark} alt="" className="mx-auto mb-3 size-12 object-contain" />
      <p className="font-display text-sm uppercase text-foreground">Career <span className="text-primary">Nexs</span></p>
      <p className="mt-2">Built in India, for every student who was never asked what they love.</p>
      <p className="mt-2">
        Designed &amp; developed by{" "}
        <Link to="/founder" className="font-semibold text-foreground underline decoration-primary/60 underline-offset-4 hover:text-primary">
          Navya Poddar · Founder
        </Link>
      </p>
      <p className="mt-2">
        Feeling low? Tele-MANAS <strong className="text-foreground">14416</strong> · KIRAN{" "}
        <strong className="text-foreground">1800-599-0019</strong>
      </p>
    </footer>
  );
}
