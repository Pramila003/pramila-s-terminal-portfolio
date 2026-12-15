import { useEffect, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ChevronDown, ExternalLink, ListOrdered } from "lucide-react";
import { Button } from "@/components/ui/button";
import { caseStudySections, type Project } from "@/data/portfolio";
import { Footer } from "@/components/portfolio/Footer";
import { Navbar } from "@/components/portfolio/Navbar";
import { Tag } from "@/components/portfolio/Terminal";

export type QuickSummary = {
  problem: string;
  solution: string;
  contribution: string;
  outcome: string;
};

type CaseStudyLayoutProps = {
  project: Project;
  summary: QuickSummary;
  children: ReactNode[];
  confidentiality?: string;
};

function SectionLinks({
  active,
  onNavigate,
}: {
  active: string;
  onNavigate?: (id: string) => void;
}) {
  return (
    <ul className="space-y-1">
      {caseStudySections.map((section) => (
        <li key={section.id}>
          <a
            href={`#${section.id}`}
            onClick={(event) => {
              if (onNavigate) {
                event.preventDefault();
                onNavigate(section.id);
              }
            }}
            aria-current={active === section.id ? "location" : undefined}
            className={`block rounded-md border-l-2 px-3 py-2 text-xs leading-5 transition-colors ${active === section.id ? "border-primary bg-primary/10 text-primary" : "border-transparent text-muted-foreground hover:border-primary/40 hover:text-primary"}`}
          >
            <span className="mr-1.5 font-mono">{section.number}.</span>
            {section.title}
          </a>
        </li>
      ))}
    </ul>
  );
}

function CaseStudyNavigation() {
  const [active, setActive] = useState<(typeof caseStudySections)[number]["id"]>(
    caseStudySections[0].id,
  );
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      let current: (typeof caseStudySections)[number]["id"] = caseStudySections[0].id;
      for (const section of caseStudySections) {
        const element = document.getElementById(section.id);
        if (element && element.getBoundingClientRect().top <= 150) current = section.id;
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = caseStudySections.at(-1)?.id ?? current;
      }
      setActive(current);
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  const navigate = (id: string) => {
    setOpen(false);
    window.requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
        block: "start",
      });
      window.history.pushState(null, "", `#${id}`);
    });
  };

  return (
    <>
      <div className="mb-7 rounded-lg border border-border bg-card lg:hidden">
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-case-study-navigation"
          className="flex min-h-12 w-full items-center justify-between gap-3 px-4 py-3 text-left font-mono text-sm"
        >
          <span className="flex items-center gap-2">
            <ListOrdered className="h-4 w-4 text-primary" aria-hidden />
            Case study sections
          </span>
          <ChevronDown
            className={`h-4 w-4 text-primary transition-transform ${open ? "rotate-180" : ""}`}
            aria-hidden
          />
        </button>
        <nav
          id="mobile-case-study-navigation"
          hidden={!open}
          aria-label="Case study sections"
          className="border-t border-border p-2"
        >
          <SectionLinks active={active} onNavigate={navigate} />
        </nav>
      </div>
      <aside className="hidden self-start lg:sticky lg:top-24 lg:block lg:max-h-[calc(100dvh-7rem)] lg:overflow-y-auto lg:rounded-xl lg:border lg:border-border lg:bg-card lg:p-3">
        <p className="px-3 pb-3 pt-1 font-mono text-xs font-semibold uppercase tracking-wider">
          On this page
        </p>
        <nav aria-label="Case study sections">
          <SectionLinks active={active} />
        </nav>
      </aside>
    </>
  );
}

export function CaseStudySection({
  index,
  id,
  title,
  children,
}: {
  index: number;
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="scroll-mt-24 border-b border-border py-9 first:pt-0 last:border-b-0 sm:py-11"
    >
      <h2 id={`${id}-heading`} className="text-xl font-bold leading-8 text-foreground sm:text-2xl">
        <span className="mr-2 font-mono text-primary">{String(index).padStart(2, "0")}.</span>
        {title}
      </h2>
      <div className="mt-5">{children}</div>
    </section>
  );
}

export function ContentCard({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`rounded-xl border border-border bg-card p-5 sm:p-6 ${className}`}>
      {children}
    </div>
  );
}

export function FeatureGrid({
  features,
}: {
  features: readonly { title: string; description: string }[];
}) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {features.map((feature) => (
        <ContentCard key={feature.title} className="h-full">
          <h3 className="font-mono text-sm font-semibold text-foreground">{feature.title}</h3>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">{feature.description}</p>
        </ContentCard>
      ))}
    </div>
  );
}

export function CaseStudyLayout({
  project,
  summary,
  children,
  confidentiality,
}: CaseStudyLayoutProps) {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12">
        <Link
          to="/"
          hash="projects"
          className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden />
          Back to Projects
        </Link>
        <header className="mt-7 rounded-xl border border-primary/25 bg-card p-5 sm:p-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded border border-primary/30 bg-primary/10 px-2.5 py-1 font-mono text-xs font-medium text-primary">
              {project.category}
            </span>
            {project.status && (
              <span className="rounded border border-border px-2.5 py-1 font-mono text-xs font-medium text-muted-foreground">
                {project.status}
              </span>
            )}
          </div>
          <h1 className="mt-4 text-3xl font-bold leading-tight text-foreground sm:text-4xl lg:text-5xl">
            {project.title}
          </h1>
          <p className="mt-3 text-lg leading-7 text-muted-foreground sm:text-xl">
            {project.subtitle}
          </p>
          <p className="mt-4 max-w-4xl leading-7 text-muted-foreground">{project.description}</p>
          <div className="mt-5 flex flex-wrap items-center gap-2">
            {project.tech.slice(0, 7).map((technology) => (
              <Tag key={technology}>{technology}</Tag>
            ))}
            {project.github && (
              <Button
                asChild
                variant="outline"
                className="ml-0 min-h-10 border-primary text-primary hover:bg-primary/10 sm:ml-auto"
              >
                <a href={project.github} target="_blank" rel="noreferrer">
                  View GitHub
                  <ExternalLink className="h-4 w-4" aria-hidden />
                </a>
              </Button>
            )}
          </div>
        </header>

        <section
          aria-label="Quick project summary"
          className="mt-7 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2"
        >
          {(
            [
              ["Problem", summary.problem],
              ["Solution", summary.solution],
              ["My Contribution", summary.contribution],
              ["Outcome", summary.outcome],
            ] as const
          ).map(([label, text]) => (
            <div key={label} className="bg-card p-5 sm:p-6">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
                {label}
              </h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{text}</p>
            </div>
          ))}
        </section>

        <div className="mt-9 lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] lg:items-start lg:gap-8 xl:grid-cols-[17rem_minmax(0,1fr)] xl:gap-10">
          <CaseStudyNavigation />
          <div className="min-w-0">
            {children}
            {confidentiality && (
              <aside className="mt-6 rounded-lg border border-warning/30 bg-card p-4 text-sm leading-6 text-muted-foreground">
                <span className="font-mono font-semibold text-warning">
                  Confidentiality notice:
                </span>{" "}
                {confidentiality}
              </aside>
            )}
            <div className="pt-8">
              <Button
                asChild
                variant="outline"
                className="h-auto min-h-11 border-primary text-primary hover:bg-primary/10"
              >
                <Link to="/" hash="projects">
                  <ArrowLeft className="h-4 w-4" />
                  Back to Projects
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
