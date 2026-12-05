import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X, FileText } from "lucide-react";
import { profile } from "@/data/portfolio";

const items = [
  { id: "home", label: "~/home" },
  { id: "about", label: "./about" },
  { id: "skills", label: "./skills" },
  { id: "experience", label: "./experience" },
  { id: "projects", label: "./projects" },
  { id: "contact", label: "./contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6" aria-label="Main">
        <Link to="/" hash="home" className="font-mono text-sm font-bold text-foreground">
          <span className="text-primary">pramila</span>@portfolio:~$
        </Link>
        <ul className="hidden items-center gap-1 lg:flex">
          {items.map((i) => (
            <li key={i.id}>
              <Link to="/" hash={i.id} className="rounded px-3 py-1.5 font-mono text-sm text-muted-foreground transition-colors hover:text-primary">
                {i.label}
              </Link>
            </li>
          ))}
          <li className="ml-2"><ResumeLink /></li>
        </ul>
        <button className="text-foreground lg:hidden" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>
      {open && (
        <ul className="border-t border-border px-4 py-3 lg:hidden">
          {items.map((i) => (
            <li key={i.id}>
              <Link to="/" hash={i.id} onClick={() => setOpen(false)} className="block py-2 font-mono text-sm text-muted-foreground hover:text-primary">
                {i.label}
              </Link>
            </li>
          ))}
          <li className="pt-2"><ResumeLink /></li>
        </ul>
      )}
    </header>
  );
}

function ResumeLink() {
  const cls = "inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 font-mono text-sm transition-colors";
  if (!profile.resume)
    return <span title="Resume link coming soon" aria-disabled="true" className={`${cls} cursor-not-allowed border-dashed border-border text-muted-foreground`}><FileText className="h-4 w-4" />resume.pdf</span>;
  return <a href={profile.resume} target="_blank" rel="noreferrer" className={`${cls} border-primary text-primary hover:bg-primary hover:text-primary-foreground`}><FileText className="h-4 w-4" />resume.pdf</a>;
}
