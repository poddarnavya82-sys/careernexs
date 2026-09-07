import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, Sprout } from "lucide-react";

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
] as const;

export function SiteNav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="no-print sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
          <span className="grid size-9 place-items-center rounded-xl bg-primary text-primary-foreground">
            <Sprout className="size-5" />
          </span>
          <span className="font-display text-lg font-semibold tracking-tight">
            Career<span className="text-primary">Nexs</span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground [&.active]:bg-secondary [&.active]:text-primary"
            >
              {l.label}
            </Link>
          ))}
        </div>

        <button
          className="rounded-lg border border-border p-2 lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      {open && (
        <div className="grid gap-1 border-t border-border/60 px-4 pb-4 pt-2 lg:hidden">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-3 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground [&.active]:bg-secondary [&.active]:text-primary"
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
    <footer className="no-print mt-24 border-t border-border/60 py-10 text-center text-sm text-muted-foreground">
      <p>Career Nexs — built in India, for every student who was never asked what they love.</p>
      <p className="mt-2">
        Designed &amp; developed by <strong className="text-foreground">Navya Poddar</strong>
      </p>
      <p className="mt-2">
        Feeling low? Tele-MANAS <strong className="text-foreground">14416</strong> · KIRAN{" "}
        <strong className="text-foreground">1800-599-0019</strong>
      </p>
    </footer>
  );
}
