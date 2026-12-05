import { forwardRef, useEffect, useRef, useState, type ComponentProps } from "react";
import { createLink, Link, useLocation } from "@tanstack/react-router";
import { Menu, X, FileText } from "lucide-react";
import { profile } from "@/data/portfolio";
import { Button } from "@/components/ui/button";

const items = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

// Router page activity is shared by every home-page anchor; section activity is not.
const SectionLink = createLink(forwardRef<HTMLAnchorElement, ComponentProps<"a"> & { sectionActive: boolean }>(
  function SectionAnchor({ sectionActive, ...props }, ref) {
    return <a {...props} ref={ref} aria-current={sectionActive ? "location" : undefined} />;
  },
));

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const pathname = useLocation({ select: (location) => location.pathname });
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (pathname !== "/") return;
    let frame = 0;
    const updateActiveSection = () => {
      frame = 0;
      const clearance = (headerRef.current?.getBoundingClientRect().bottom ?? 64) + 100;
      let current = "home";
      for (const item of items) {
        const section = document.getElementById(item.id);
        if (section && section.getBoundingClientRect().top <= clearance) current = item.id;
      }
      if (window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) current = "contact";
      setActiveSection(current);
    };
    const scheduleUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(updateActiveSection);
    };
    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [pathname]);
  const isActive = (id: string) => pathname === "/" && activeSection === id;
  const linkClass = (id: string) => `cursor-pointer rounded text-sm font-medium transition-colors hover:text-primary ${isActive(id) ? "text-primary" : "text-navigation-foreground"}`;
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const closeOnDesktop = () => { if (desktop.matches) setOpen(false); };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const closeOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) setOpen(false);
    };
    desktop.addEventListener("change", closeOnDesktop);
    document.addEventListener("keydown", closeOnEscape);
    document.addEventListener("pointerdown", closeOutside);
    return () => {
      desktop.removeEventListener("change", closeOnDesktop);
      document.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("pointerdown", closeOutside);
    };
  }, [open]);
  return (
    <header ref={headerRef} className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur-md">
      <nav className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-2 px-4 py-3 sm:px-6 lg:flex lg:justify-between" aria-label="Main">
        <Link to="/" hash="home" onClick={() => setOpen(false)} className="min-w-0 truncate border-l-2 border-primary pl-3 text-lg font-bold text-foreground sm:text-xl">
          Pramila <span className="text-primary">Yamgar</span>
        </Link>
        <ul className="hidden items-center gap-1 lg:flex">
          {items.map((i) => (
            <li key={i.id}>
              <SectionLink to="/" hash={i.id} hashScrollIntoView={{ behavior: "auto", block: "start" }} sectionActive={isActive(i.id)} className={`${linkClass(i.id)} px-3 py-1.5`}>
                {i.label}
              </SectionLink>
            </li>
          ))}
          <li className="ml-2"><ResumeLink /></li>
        </ul>
        <Button ref={toggleRef} variant="ghost" size="icon" className="min-h-11 min-w-11 shrink-0 text-foreground lg:hidden" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-navigation">
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </Button>
      </nav>
        <ul id="mobile-navigation" hidden={!open} className="absolute inset-x-0 top-full max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-b border-t border-border bg-background px-4 py-3 lg:hidden">
          {items.map((i) => (
            <li key={i.id}>
              <SectionLink to="/" hash={i.id} hashScrollIntoView={{ behavior: "auto", block: "start" }} onClick={() => setOpen(false)} sectionActive={isActive(i.id)} className={`${linkClass(i.id)} block py-2`}>
                {i.label}
              </SectionLink>
            </li>
          ))}
          <li className="pt-2"><ResumeLink /></li>
        </ul>
    </header>
  );
}

function ResumeLink() {
  const cls = "inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 font-mono text-sm transition-colors";
  if (!profile.resume)
    return <span title="Resume link coming soon" aria-disabled="true" className={`${cls} cursor-not-allowed border-dashed border-border text-muted-foreground`}><FileText className="h-4 w-4" />Resume</span>;
  return <Button asChild variant="outline" className="font-mono font-normal border-primary text-primary hover:bg-primary hover:text-primary-foreground"><a href={profile.resume} target="_blank" rel="noreferrer"><FileText className="h-4 w-4" />Resume</a></Button>;
}
