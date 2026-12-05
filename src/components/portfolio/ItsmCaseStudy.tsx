import { useEffect, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  BookOpen,
  BrainCircuit,
  Briefcase,
  Building2,
  CalendarDays,
  Check,
  ChevronDown,
  CircleAlert,
  CircleCheck,
  CircleDot,
  Code2,
  Database,
  FileText,
  FolderKanban,
  GitBranch,
  Languages,
  Lightbulb,
  ListChecks,
  ListOrdered,
  LockKeyhole,
  MessagesSquare,
  Network,
  PanelsTopLeft,
  RefreshCw,
  Search,
  Server,
  ShieldCheck,
  UserCheck,
  Workflow,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Footer } from "@/components/portfolio/Footer";
import { Navbar } from "@/components/portfolio/Navbar";
import { Tag } from "@/components/portfolio/Terminal";
import { ArchitectureDiagram, ApprovalRules, WorkflowDiagram } from "@/components/portfolio/ItsmDiagrams";
import { caseStudySections, experience, itsmCaseStudy, projects } from "@/data/portfolio";

function StatusBadge({ children }: { children: string }) {
  return <span className="inline-flex w-fit items-center gap-1.5 rounded border border-primary/40 bg-primary/10 px-2.5 py-1 font-mono text-xs font-medium uppercase tracking-wider text-primary"><CircleDot className="h-3.5 w-3.5" aria-hidden />{children}</span>;
}

function ContentCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-xl border border-border bg-card p-5 sm:p-6 ${className}`}>{children}</div>;
}

function CaseStudySection({ id, number, title, children }: { id: string; number: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-24 border-b border-border py-9 first:pt-0 last:border-b-0 sm:py-11">
      <h2 id={`${id}-heading`} className="font-mono text-xl font-bold leading-8 text-foreground sm:text-2xl">
        <span className="mr-2 text-primary">{number}.</span>{title}
      </h2>
      <div className="mt-5">{children}</div>
    </section>
  );
}

function SectionLinks({ active, onNavigate }: { active: string; onNavigate?: (id: string) => void }) {
  return (
    <ul className="space-y-1">
      {caseStudySections.map((section) => {
        const selected = active === section.id;
        return (
          <li key={section.id}>
            <a
              href={`#${section.id}`}
              onClick={(event) => {
                if (onNavigate) {
                  event.preventDefault();
                  onNavigate(section.id);
                }
              }}
              aria-current={selected ? "location" : undefined}
              className={`block rounded-md border-l-2 px-3 py-2 text-xs leading-5 transition-colors ${selected ? "border-primary bg-primary/10 text-primary" : "border-transparent text-muted-foreground hover:border-primary/40 hover:text-primary"}`}
            >
              <span className="mr-1.5 font-mono">{section.number}.</span>{section.title}
            </a>
          </li>
        );
      })}
    </ul>
  );
}

function CaseStudyNavigation() {
  const [active, setActive] = useState<string>(caseStudySections[0].id);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const clearance = 150;
      let current: string = caseStudySections[0].id;
      for (const section of caseStudySections) {
        const element = document.getElementById(section.id);
        if (element && element.getBoundingClientRect().top <= clearance) current = section.id;
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = caseStudySections.at(-1)?.id ?? current;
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

  return (
    <>
      <div className="mb-7 rounded-lg border border-border bg-card lg:hidden">
        <button type="button" onClick={() => setMobileOpen((open) => !open)} aria-expanded={mobileOpen} aria-controls="mobile-case-study-navigation" className="flex min-h-12 w-full items-center justify-between gap-3 rounded-lg px-4 py-3 text-left font-mono text-sm text-foreground">
          <span className="flex items-center gap-2"><ListOrdered className="h-4 w-4 text-primary" aria-hidden />Case study sections</span>
          <ChevronDown className={`h-4 w-4 text-primary transition-transform ${mobileOpen ? "rotate-180" : ""}`} aria-hidden />
        </button>
        <nav id="mobile-case-study-navigation" hidden={!mobileOpen} aria-label="Case study sections" className="border-t border-border p-2">
          <SectionLinks active={active} onNavigate={(id) => {
            setMobileOpen(false);
            window.requestAnimationFrame(() => {
              window.requestAnimationFrame(() => {
                document.getElementById(id)?.scrollIntoView({ behavior: "auto", block: "start" });
                window.history.pushState(null, "", `#${id}`);
              });
            });
          }} />
        </nav>
      </div>
      <aside className="hidden self-start lg:sticky lg:top-24 lg:block lg:max-h-[calc(100dvh-7rem)] lg:overflow-y-auto lg:rounded-xl lg:border lg:border-border lg:bg-card lg:p-3">
        <p className="px-3 pb-3 pt-1 font-mono text-xs font-semibold uppercase tracking-wider text-foreground">On this page</p>
        <nav aria-label="Case study sections"><SectionLinks active={active} /></nav>
      </aside>
    </>
  );
}

const technologyIcons: LucideIcon[] = [Code2, Server, BrainCircuit, Database, Wrench, PanelsTopLeft, GitBranch];
const featureIcons: LucideIcon[] = [ListOrdered, Search, BrainCircuit, Workflow, RefreshCw, UserCheck, MessagesSquare, Languages];
const decisionIcons: LucideIcon[] = [Workflow, GitBranch, UserCheck, ListChecks, Search, MessagesSquare];

export function ItsmCaseStudy() {
  const project = projects.find((item) => item.slug === "itsm-desk-agent");
  if (!project) return null;
  const current = experience.current;
  const metadata: { label: string; value: string; icon: LucideIcon }[] = [
    { label: "Organization", value: current.company, icon: Building2 },
    { label: "Role", value: project.role ?? current.role, icon: Briefcase },
    { label: "Duration", value: current.dates, icon: CalendarDays },
    { label: "Category", value: project.category, icon: FolderKanban },
    { label: "Domain", value: itsmCaseStudy.domain, icon: Network },
    { label: "Status", value: project.status ?? current.status, icon: CircleDot },
  ];

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12">
        <Link to="/" hash="projects" className="inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
          <ArrowLeft className="h-4 w-4" aria-hidden />Back to Projects
        </Link>

        <header className="mt-7 rounded-xl border border-primary/25 bg-card p-5 sm:p-8">
          <div className="flex flex-wrap items-center gap-3">
            <p className="font-mono text-sm font-medium text-primary">Professional Case Study</p>
            {project.status && <StatusBadge>{project.status}</StatusBadge>}
          </div>
          <h1 className="mt-4 font-mono text-3xl font-bold leading-tight text-foreground sm:text-4xl lg:text-5xl">{project.title}</h1>
          <p className="mt-3 text-lg leading-7 text-muted-foreground sm:text-xl">{project.subtitle}</p>
          <dl className="mt-7 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {metadata.map(({ label, value, icon: Icon }) => (
              <div key={label} className="flex min-w-0 gap-3 rounded-lg border border-border bg-background/45 p-4">
                <Icon className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
                <div className="min-w-0">
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">{label}</dt>
                  <dd className="mt-1.5 break-words text-sm font-medium leading-6 text-foreground">{value}</dd>
                </div>
              </div>
            ))}
          </dl>
        </header>

        <div className="mt-9 lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] lg:items-start lg:gap-8 xl:grid-cols-[17rem_minmax(0,1fr)] xl:gap-10">
          <CaseStudyNavigation />
          <div className="min-w-0">
            <CaseStudySection id="project-overview" number="01" title="Project Overview">
              <ContentCard>
                <div className="space-y-4 leading-7 text-muted-foreground">{itsmCaseStudy.overview.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
              </ContentCard>
            </CaseStudySection>

            <CaseStudySection id="problem-statement" number="02" title="Problem Statement">
              <ContentCard>
                <div className="space-y-4 leading-7 text-muted-foreground">{itsmCaseStudy.problem.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
              </ContentCard>
            </CaseStudySection>

            <CaseStudySection id="project-objectives" number="03" title="Project Objectives">
              <ul className="grid gap-3 sm:grid-cols-2">
                {itsmCaseStudy.objectives.map((objective) => (
                  <li key={objective} className="flex gap-3 rounded-lg border border-border bg-card p-4 text-sm leading-6 text-muted-foreground">
                    <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden /><span>{objective}</span>
                  </li>
                ))}
              </ul>
            </CaseStudySection>

            <CaseStudySection id="technology-stack" number="04" title="Technology Stack">
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {itsmCaseStudy.technologies.map((group, index) => {
                  const Icon = technologyIcons[index] ?? Code2;
                  return (
                    <ContentCard key={group.title} className="h-full border-primary/20">
                      <Icon className="h-5 w-5 text-primary" aria-hidden />
                      <h3 className="mt-3 font-mono text-sm font-semibold leading-6 text-foreground">{group.title}</h3>
                      <ul className="mt-3 flex flex-wrap gap-1.5">{group.items.map((item) => <li key={item}><Tag>{item}</Tag></li>)}</ul>
                    </ContentCard>
                  );
                })}
              </div>
            </CaseStudySection>

            <CaseStudySection id="core-features" number="05" title="Core Features">
              <div className="grid items-start gap-4 sm:grid-cols-2">
                {itsmCaseStudy.features.map((feature, index) => {
                  const Icon = featureIcons[index] ?? BrainCircuit;
                  return (
                    <ContentCard key={feature.title} className="h-full">
                      <div className="flex items-start gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-primary/30 bg-primary/10"><Icon className="h-4 w-4 text-primary" aria-hidden /></span>
                        <h3 className="pt-1.5 font-mono text-sm font-semibold leading-6 text-foreground">{feature.title}</h3>
                      </div>
                      <p className="mt-3 text-sm leading-6 text-muted-foreground">{feature.description}</p>
                    </ContentCard>
                  );
                })}
              </div>
            </CaseStudySection>

            <CaseStudySection id="workflow-execution" number="06" title="Workflow Execution">
              <WorkflowDiagram />
              <ApprovalRules />
            </CaseStudySection>

            <CaseStudySection id="technical-challenges" number="07" title="Technical Challenges and Solutions">
              <div className="space-y-5">
                {itsmCaseStudy.challenges.map((challenge, index) => (
                  <ContentCard key={challenge.title}>
                    <h3 className="font-mono text-base font-semibold leading-7 text-foreground"><span className="mr-2 text-primary">Challenge {String(index + 1).padStart(2, "0")}</span>— {challenge.title}</h3>
                    <div className="mt-5">
                      <div className="flex items-center gap-2"><CircleAlert className="h-4 w-4 text-warning" aria-hidden /><h4 className="font-mono text-sm font-semibold text-warning">Problem</h4></div>
                      <p className="mt-2 text-sm leading-7 text-muted-foreground">{challenge.problem}</p>
                    </div>
                    <div className="my-5 border-t border-border" />
                    <div>
                      <div className="flex items-center gap-2"><CircleCheck className="h-4 w-4 text-primary" aria-hidden /><h4 className="font-mono text-sm font-semibold text-primary">Solution</h4></div>
                      <div className="mt-2 space-y-3 text-sm leading-7 text-muted-foreground">{challenge.solution.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
                    </div>
                  </ContentCard>
                ))}
              </div>
            </CaseStudySection>

            <CaseStudySection id="system-architecture" number="08" title="System Architecture">
              <ContentCard className="mb-5">
                <div className="space-y-4 leading-7 text-muted-foreground">{itsmCaseStudy.architecture.description.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
              </ContentCard>
              <ArchitectureDiagram />
            </CaseStudySection>

            <CaseStudySection id="engineering-decisions" number="09" title="Engineering Design Decisions">
              <div className="grid items-start gap-4 sm:grid-cols-2">
                {itsmCaseStudy.decisions.map((decision, index) => {
                  const Icon = decisionIcons[index] ?? Lightbulb;
                  return (
                    <ContentCard key={decision.title} className="h-full">
                      <Icon className="h-5 w-5 text-primary" aria-hidden />
                      <h3 className="mt-3 font-mono text-sm font-semibold leading-6 text-foreground">{decision.title}</h3>
                      <p className="mt-3 text-sm leading-6 text-muted-foreground">{decision.description}</p>
                    </ContentCard>
                  );
                })}
              </div>
            </CaseStudySection>

            <CaseStudySection id="key-outcomes" number="10" title="Key Outcomes">
              <ul className="grid gap-3 sm:grid-cols-2">
                {itsmCaseStudy.outcomes.map((outcome) => (
                  <li key={outcome} className="flex gap-3 rounded-lg border border-primary/20 bg-card p-4 text-sm leading-6 text-muted-foreground"><Check className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden /><span>{outcome}</span></li>
                ))}
              </ul>
            </CaseStudySection>

            <CaseStudySection id="key-learnings" number="11" title="Key Learnings">
              <ContentCard>
                <BookOpen className="h-6 w-6 text-primary" aria-hidden />
                <div className="mt-4 space-y-4 leading-7 text-muted-foreground">{itsmCaseStudy.learnings.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
              </ContentCard>
            </CaseStudySection>

            <CaseStudySection id="confidentiality-notice" number="12" title="Confidentiality Notice">
              <ContentCard className="border-border bg-background/45">
                <div className="flex items-center gap-3"><LockKeyhole className="h-5 w-5 text-primary" aria-hidden /><h3 className="font-mono text-sm font-semibold text-foreground">Professional confidentiality</h3></div>
                <div className="mt-4 space-y-4 text-sm leading-7 text-muted-foreground">{itsmCaseStudy.confidentiality.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
              </ContentCard>
            </CaseStudySection>

            <div className="pt-8">
              <Button asChild variant="outline" className="h-auto min-h-11 border-primary font-mono font-normal text-primary hover:bg-primary/10 hover:text-primary">
                <Link to="/" hash="projects"><ArrowLeft className="h-4 w-4" />Back to Projects</Link>
              </Button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
