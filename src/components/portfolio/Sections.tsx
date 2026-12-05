import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Copy, Download, Mail, MapPin, Briefcase, CalendarDays, GraduationCap, FileText, Code2, BrainCircuit, Server, Database, ScanText, PanelsTopLeft, Wrench, ChartNoAxesCombined, Bot, Check, LockKeyhole, ShieldCheck, type LucideIcon } from "lucide-react";
import { about, contact, education, experience, filterProjects, projectCategories, profile, projects, skills, type Project, type ProjectCategory, type ProjectIcon } from "@/data/portfolio";
import { LinkButton, Section, Tag, TerminalWindow } from "./Terminal";
import { TypingRoles } from "./TypingRoles";
import { GithubIcon, LinkedinIcon } from "./Icons";
import { SkillsGrid } from "./SkillsGrid";

export function Hero() {
  const reduceMotion = useReducedMotion();
  return (
    <section id="home" className="scroll-mt-20 border-b border-border py-10 sm:py-12">
      <motion.div initial={reduceMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduceMotion ? 0 : 0.5 }}>
        <div className="max-w-4xl">
          <div>
            <h1 className="text-4xl font-bold leading-tight text-foreground sm:text-5xl lg:text-6xl">{profile.name}</h1>
            <p className="mt-4 text-xl font-medium text-foreground sm:text-2xl">{profile.headline}</p>
            <p className="mt-3 min-h-14 font-mono text-base leading-7 sm:min-h-7 sm:text-lg"><TypingRoles roles={profile.roles} /></p>
          </div>
          <p className="mt-6 max-w-3xl leading-relaxed text-muted-foreground">{profile.description}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild className="h-auto min-h-11 font-mono font-normal hover:bg-primary/85"><Link to="/" hash="projects">
              View Projects <ArrowRight className="h-4 w-4" />
            </Link></Button>
            <LinkButton href={profile.resume} download><Download className="h-4 w-4" />Download Resume</LinkButton>
            <Button asChild variant="ghost" className="h-auto min-h-11 border border-border font-mono font-normal hover:border-primary hover:bg-transparent hover:text-primary"><Link to="/" hash="contact">
              <Mail className="h-4 w-4" />Contact Me
            </Link></Button>
          </div>
          <div className="mt-6 flex gap-2">
            <SocialIcon href={profile.github} label="GitHub"><GithubIcon /></SocialIcon>
            <SocialIcon href={profile.linkedin} label="LinkedIn"><LinkedinIcon /></SocialIcon>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

function SocialIcon({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  if (!href) return <Button disabled variant="ghost" size="icon" title={`${label} link coming soon`} aria-label={`${label} (link coming soon)`} className="min-h-11 min-w-11 text-muted-foreground [&_svg]:size-5">{children}</Button>;
  return <Button asChild variant="ghost" size="icon" className="min-h-11 min-w-11 text-muted-foreground hover:bg-transparent hover:text-primary [&_svg]:size-5"><a href={href} target="_blank" rel="noreferrer" aria-label={label} title={label}>{children}</a></Button>;
}

export function About() {
  return (
    <Section id="about" title="About Me">
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <div className="min-w-0">
          <div className="space-y-4 leading-relaxed text-muted-foreground">{about.map((p) => <p key={p}>{p}</p>)}</div>
        </div>
        <TerminalWindow title="" variant="plain">
          <div className="mb-4 flex items-center gap-3"><GraduationCap className="h-5 w-5 text-primary" aria-hidden /><h3 className="text-lg font-semibold text-foreground">Education</h3></div>
          <p className="font-semibold leading-relaxed text-foreground">{education.degree}</p>
          <p className="mt-2 text-sm text-muted-foreground">{education.school}</p>
           <p className="mt-2 font-mono text-sm text-primary">Graduated: {education.graduation}</p>
           <p className="mt-2 font-mono text-sm text-primary">CGPA: {education.cgpa}</p>
        </TerminalWindow>
      </div>
    </Section>
  );
}

export function Skills() {
  const categoryIcons = { languages: Code2, agentic_ai: BrainCircuit, backend: Server, databases: Database, ml_nlp: ScanText, frontend: PanelsTopLeft, developer_tools: Wrench, data_analytics: ChartNoAxesCombined };
  return (
    <Section id="skills" title="Technical Skills">
      <SkillsGrid>
        {skills.map((g) => {
          const Icon = categoryIcons[g.file as keyof typeof categoryIcons] ?? Code2;
          return (
          <TerminalWindow key={g.file} title="" variant="plain" className={`min-w-0 ${g.file === "agentic_ai" ? "border-primary/50" : ""}`}>
            <Icon className={`mb-4 h-5 w-5 ${g.file === "agentic_ai" ? "text-primary" : "text-muted-foreground"}`} aria-hidden />
            <h3 className="break-words text-base font-semibold leading-6 text-foreground">{g.title}</h3>
            <ul className="mt-3 flex flex-wrap gap-2">{g.items.map((s) => <li key={s} className="min-w-0 max-w-full [&>span]:inline-block [&>span]:max-w-full [&>span]:break-words [&>span]:leading-5"><Tag>{s}</Tag></li>)}</ul>
          </TerminalWindow>
        ); })}
      </SkillsGrid>
    </Section>
  );
}

export function Experience() {
  const { current, training } = experience;
  const technologies = projects.find((project) => project.slug === "itsm-desk-agent")?.tech ?? [];
  return (
    <Section id="experience" title="Professional Experience" subtitle="My journey in software development and artificial intelligence." cursor>
      <ol className="relative ml-1 space-y-6 before:absolute before:bottom-5 before:left-[19px] before:top-5 before:w-px before:bg-primary/40 sm:ml-2">
        <li className="relative pl-14 sm:pl-16">
          <span className="absolute left-0 top-5 z-10 flex h-10 w-10 items-center justify-center rounded-lg border border-primary/40 bg-card text-primary" aria-hidden>
            <Briefcase className="h-4 w-4" />
          </span>
          <TerminalWindow title="" variant="plain" className="hover:border-primary/60">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h3 className="break-words text-xl font-bold leading-7 text-foreground">{current.role}</h3>
                <p className="mt-1.5 break-words font-medium leading-6 text-primary">{current.company}</p>
              </div>
              <span className="shrink-0 rounded border border-primary/40 bg-primary/10 px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-primary">{current.status}</span>
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
              <span className="flex items-center gap-2"><CalendarDays className="h-4 w-4 shrink-0 text-primary" aria-hidden />{current.dates}</span>
              <span className="flex items-center gap-2"><MapPin className="h-4 w-4 shrink-0 text-primary" aria-hidden />{current.location}</span>
              <span className="rounded border border-border px-2 py-0.5 font-mono text-xs">{current.employmentType}</span>
            </div>
            <div className="mt-5 border-t border-border" />
            <p className="mt-5 text-sm"><span className="text-muted-foreground">Associated project · </span><span className="font-medium text-primary">{current.project}</span></p>
            <ul className="mt-4 space-y-2.5">
              {current.points.map((point) => (
                <li key={point} className="flex gap-3 text-sm leading-6 text-muted-foreground">
                  <span className="mt-[9px] h-1.5 w-1.5 shrink-0 bg-primary" aria-hidden />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <ul className="mt-5 flex flex-wrap gap-2" aria-label="Internship technologies">
              {technologies.map((technology) => <li key={technology}><Tag>{technology}</Tag></li>)}
            </ul>
          </TerminalWindow>
        </li>
        <li className="relative pl-14 sm:pl-16">
          <span className="absolute left-0 top-5 z-10 flex h-10 w-10 items-center justify-center rounded-lg border border-primary/40 bg-card text-primary" aria-hidden>
            <Briefcase className="h-4 w-4" />
          </span>
          <TerminalWindow title="" variant="plain" className="hover:border-primary/60">
            <h3 className="break-words text-xl font-bold leading-7 text-foreground">{training.title}</h3>
            <p className="mt-1.5 break-words font-medium leading-6 text-primary">{training.org}</p>
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
              <span className="flex items-center gap-2"><CalendarDays className="h-4 w-4 shrink-0 text-primary" aria-hidden />{training.dates}</span>
              <span className="flex items-center gap-2"><MapPin className="h-4 w-4 shrink-0 text-primary" aria-hidden />{training.location}</span>
              <span className="rounded border border-border px-2 py-0.5 font-mono text-xs">{training.type}</span>
            </div>
            <div className="mt-5 border-t border-border" />
            <p className="mt-5 text-sm"><span className="text-muted-foreground">Project · </span><span className="font-medium text-primary">{training.project}</span></p>
            <ul className="mt-4 space-y-2.5">
              {training.points.map((point) => (
                <li key={point} className="flex gap-3 text-sm leading-6 text-muted-foreground">
                  <span className="mt-[9px] h-1.5 w-1.5 shrink-0 bg-primary" aria-hidden />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </TerminalWindow>
        </li>
      </ol>
    </Section>
  );
}

export const projectFilters = ["All", ...projectCategories] as const;

export function Projects({ filter }: { filter: string }) {
  const selectedFilter = filter === "All" || projectCategories.includes(filter as ProjectCategory) ? filter as "All" | ProjectCategory : "All";
  const shown = filterProjects(projects, selectedFilter);
  return (
    <Section id="projects" command="ls ~/projects" title="Featured Projects">
      <div className="mb-6 flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
        {projectFilters.map((f) => (
          <Link key={f} to="/" search={f === "All" ? {} : { category: f }} hash="projects" resetScroll={false}
            aria-pressed={filter === f}
            className={`rounded-md border px-3 py-1.5 font-mono text-xs transition-colors ${filter === f ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground hover:border-primary hover:text-primary"}`}>
            {f === "All" ? "--all" : `--${f.toLowerCase().replace(" ", "-")}`}
          </Link>
        ))}
      </div>
      <div className="grid gap-5 md:grid-cols-2">{shown.map((p) => <ProjectCard key={p.slug} project={p} />)}</div>
    </Section>
  );
}

function ItsmProjectCard({ project: p }: { project: Project }) {
  return (
    <TerminalWindow title="" variant="plain" className="flex h-full flex-col border-primary/30 hover:border-primary/60">
      <div className="flex items-start justify-between gap-4">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-primary/35 bg-primary/10 text-primary" aria-hidden>
          <Bot className="h-6 w-6" />
        </span>
        {p.status && <span className="rounded border border-primary/40 bg-primary/10 px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-primary">{p.status}</span>}
      </div>
      <p className="mt-5 font-mono text-xs text-primary">{p.category}</p>
      <h3 className="mt-2 font-mono text-xl font-bold text-foreground">{p.title}</h3>
      {p.subtitle && <p className="mt-1.5 font-medium leading-6 text-foreground">{p.subtitle}</p>}
      {p.role && <p className="mt-2 text-sm text-muted-foreground">Role: <span className="text-primary">{p.role}</span></p>}

      <div className="mt-5 border-t border-border pt-5">
        <p className="text-sm leading-6 text-muted-foreground">{p.description}</p>
      </div>
      {p.features && (
        <div className="mt-5 border-t border-border pt-5">
          <h4 className="text-sm font-semibold text-foreground">Key features</h4>
          <ul className="mt-3 space-y-2.5">
            {p.features.map((feature) => (
              <li key={feature} className="flex gap-2.5 text-sm leading-6 text-muted-foreground">
                <Check className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
      <div className="mt-5 border-t border-border pt-5">
        <h4 className="text-sm font-semibold text-foreground">Technology stack</h4>
        <ul className="mt-3 flex flex-wrap gap-1.5">{(p.featuredTech ?? p.tech).map((technology) => <li key={technology}><Tag>{technology}</Tag></li>)}</ul>
      </div>
      <div className="mt-auto pt-6">
        <Button asChild className="h-auto min-h-11 w-full font-mono font-normal hover:bg-primary/85 sm:w-auto">
          <Link to="/case-study/itsm-desk-agent">
            <FileText className="h-4 w-4" />View Case Study<ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
        {p.sourceNote && <p className="mt-3 flex items-start gap-2 text-xs leading-5 text-muted-foreground"><LockKeyhole className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden />{p.sourceNote}</p>}
      </div>
    </TerminalWindow>
  );
}

const projectIcons: Record<ProjectIcon, LucideIcon> = {
  bot: Bot,
  scan: ScanText,
  workflow: PanelsTopLeft,
  map: MapPin,
  file: FileText,
  shield: ShieldCheck,
};

function ProjectCard({ project: p }: { project: Project }) {
  const Icon = projectIcons[p.icon];
  const isCaseStudy = p.route.startsWith("/case-study");

  return (
    <TerminalWindow title="" variant="plain" className="flex h-full flex-col border-primary/30 transition-colors hover:border-primary/60">
      <div className="flex items-start justify-between gap-4">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-primary/35 bg-primary/10 text-primary" aria-hidden><Icon className="h-6 w-6" /></span>
        {p.status && <span className="rounded border border-primary/40 bg-primary/10 px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-primary">{p.status}</span>}
      </div>
      <p className="mt-5 font-mono text-xs text-primary">{p.category}</p>
      <h3 className="mt-2 min-w-0 font-mono text-xl font-bold text-foreground"><Link to={p.route}>{p.title}</Link></h3>
      <p className="mt-4 text-sm leading-6 text-muted-foreground">{p.cardDescription}</p>
      <div className="mt-5 border-t border-border pt-5">
        <h4 className="text-sm font-semibold text-foreground">Key highlights</h4>
        <ul className="mt-3 space-y-2">{p.featuredHighlights.map((highlight) => <li key={highlight} className="flex gap-2.5 text-sm leading-6 text-muted-foreground"><Check className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden /><span>{highlight}</span></li>)}</ul>
      </div>
      <div className="mt-5 border-t border-border pt-5">
        <h4 className="text-sm font-semibold text-foreground">Technology stack</h4>
        <ul className="mt-3 flex flex-wrap gap-1.5">{p.featuredTech.map((technology) => <li key={technology}><Tag>{technology}</Tag></li>)}</ul>
      </div>
      <div className="mt-auto flex flex-wrap gap-3 pt-6">
        <Button asChild className="h-auto min-h-11 font-mono font-normal hover:bg-primary/85"><Link to={p.route}>{isCaseStudy ? <FileText className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}{isCaseStudy ? "View Case Study" : "View Project Details"}<ArrowRight className="h-4 w-4" /></Link></Button>
        {p.github && <LinkButton href={p.github}><GithubIcon className="h-4 w-4" />GitHub</LinkButton>}
      </div>
      {p.sourceNote && <p className="mt-3 flex items-start gap-2 text-xs leading-5 text-muted-foreground"><LockKeyhole className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden />{p.sourceNote}</p>}
    </TerminalWindow>
  );
}

function LegacyProjectCard({ project: p }: { project: Project }) {
  if (p.slug === "itsm-desk-agent") return <ItsmProjectCard project={p} />;
  if (p.slug === "linkpilot-ai") return <LinkPilotProjectCard project={p} />;
  if (p.slug === "travelmate-ai") return <TravelMateProjectCard project={p} />;
  if (p.slug === "smart-exam-evaluator") return <SmartExamProjectCard project={p} />;
  if (p.slug === "rakshanet") return <RakshaNetProjectCard project={p} />;
  if (p.slug === "handwritten-ocr") return <HandwrittenOcrProjectCard project={p} />;
  if (p.slug === "road-object-detection") return <RoadObjectDetectionProjectCard project={p} />;
  return (
    <TerminalWindow title="" variant="plain" className="flex h-full flex-col border-primary/30 hover:border-primary/60">
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-mono text-xs text-primary">{p.category}</span>
        {p.status && <span className="rounded border border-warning/50 px-1.5 py-0.5 font-mono text-xs text-warning">{p.status}</span>}
      </div>
      <h3 className="mt-2 font-mono text-lg font-semibold text-foreground">{p.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.description}</p>
      {p.features && (
        <div className="mt-4">
          <p className="font-mono text-xs text-muted-foreground">{p.planned ? "// built" : "// key features"}</p>
          <ul className="mt-1.5 space-y-1">{p.features.map((f) => <li key={f} className="text-sm text-foreground"><span className="font-mono text-primary">✓ </span>{f}</li>)}</ul>
        </div>
      )}
      {p.planned && (
        <div className="mt-3">
          <p className="font-mono text-xs text-muted-foreground">// planned</p>
          <ul className="mt-1.5 space-y-1">{p.planned.map((f) => <li key={f} className="text-sm text-muted-foreground"><span className="font-mono text-warning">○ </span>{f}</li>)}</ul>
        </div>
      )}
      <ul className="mt-4 flex flex-wrap gap-1.5">{p.tech.map((t) => <li key={t}><Tag>{t}</Tag></li>)}</ul>
      <div className="mt-auto pt-5">
        {p.caseStudy ? (
          <Link to="/case-study/itsm-desk-agent" className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 font-mono text-sm text-primary-foreground transition-colors hover:bg-primary/85">
            <FileText className="h-4 w-4" />View Case Study
          </Link>
        ) : p.github ? (
          <LinkButton href={p.github}><GithubIcon className="h-4 w-4" />GitHub</LinkButton>
        ) : null}
      </div>
    </TerminalWindow>
  );
}

function TravelMateProjectCard({ project: p }: { project: Project }) {
  return (
    <TerminalWindow title="" variant="plain" className="flex h-full flex-col border-primary/30 hover:border-primary/60">
      <div className="min-w-0">
        <Link to="/projects/travelmate-ai" className="font-mono text-xl font-bold text-foreground transition-colors hover:text-primary">{p.title}</Link>
        {p.subtitle && <p className="mt-1.5 font-medium leading-6 text-foreground">{p.subtitle}</p>}
      </div>
      <p className="mt-5 text-sm leading-6 text-muted-foreground">{p.description}</p>
      {p.features && <ul className="mt-5 space-y-2 border-t border-border pt-5">{p.features.map((feature) => <li key={feature} className="flex gap-2.5 text-sm leading-6 text-muted-foreground"><Check className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden /><span>{feature}</span></li>)}</ul>}
      <ul className="mt-5 flex flex-wrap gap-1.5">{p.tech.map((technology) => <li key={technology}><Tag>{technology}</Tag></li>)}</ul>
      <div className="mt-auto flex flex-wrap gap-3 pt-6">
        <Button asChild className="h-auto min-h-11 font-mono font-normal hover:bg-primary/85"><Link to="/projects/travelmate-ai">View Project Details<ArrowRight className="h-4 w-4" /></Link></Button>
        {p.github && <LinkButton href={p.github}><GithubIcon className="h-4 w-4" />GitHub</LinkButton>}
      </div>
    </TerminalWindow>
  );
}

function SmartExamProjectCard({ project: p }: { project: Project }) {
  return (
    <TerminalWindow title="" variant="plain" className="flex h-full flex-col border-primary/30 hover:border-primary/60">
      <div className="min-w-0">
        <p className="font-mono text-xs text-primary">{p.category}</p>
        <Link to="/projects/smart-exam-evaluator" className="font-mono text-xl font-bold text-foreground transition-colors hover:text-primary">{p.title}</Link>
        {p.subtitle && <p className="mt-1.5 font-medium leading-6 text-foreground">{p.subtitle}</p>}
      </div>
      <p className="mt-5 text-sm leading-6 text-muted-foreground">{p.description}</p>
      {p.features && <ul className="mt-5 space-y-2 border-t border-border pt-5">{p.features.map((feature) => <li key={feature} className="flex gap-2.5 text-sm leading-6 text-muted-foreground"><Check className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden /><span>{feature}</span></li>)}</ul>}
      <ul className="mt-5 flex flex-wrap gap-1.5">{p.tech.map((technology) => <li key={technology}><Tag>{technology}</Tag></li>)}</ul>
      <div className="mt-auto flex flex-wrap gap-3 pt-6">
        <Button asChild className="h-auto min-h-11 font-mono font-normal hover:bg-primary/85"><Link to="/projects/smart-exam-evaluator">View Project Details<ArrowRight className="h-4 w-4" /></Link></Button>
        {p.github && <LinkButton href={p.github}><GithubIcon className="h-4 w-4" />GitHub</LinkButton>}
      </div>
    </TerminalWindow>
  );
}

function RakshaNetProjectCard({ project: p }: { project: Project }) {
  return (
    <TerminalWindow title="" variant="plain" className="flex h-full flex-col border-primary/30 hover:border-primary/60">
      <div className="min-w-0">
        <Link to="/projects/rakshanet" className="font-mono text-xl font-bold text-foreground transition-colors hover:text-primary">RakshaNet</Link>
        {p.subtitle && <p className="mt-1.5 font-medium leading-6 text-foreground">{p.subtitle}</p>}
      </div>
      <p className="mt-5 text-sm leading-6 text-muted-foreground">{p.description}</p>
      {p.features && <ul className="mt-5 space-y-2 border-t border-border pt-5">{p.features.map((feature) => <li key={feature} className="flex gap-2.5 text-sm leading-6 text-muted-foreground"><Check className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden /><span>{feature}</span></li>)}</ul>}
      <ul className="mt-5 flex flex-wrap gap-1.5">{p.tech.map((technology) => <li key={technology}><Tag>{technology}</Tag></li>)}</ul>
      <div className="mt-auto flex flex-wrap gap-3 pt-6">
        <Button asChild className="h-auto min-h-11 font-mono font-normal hover:bg-primary/85"><Link to="/projects/rakshanet">View Project Details<ArrowRight className="h-4 w-4" /></Link></Button>
        {p.github && <LinkButton href={p.github}><GithubIcon className="h-4 w-4" />GitHub</LinkButton>}
      </div>
    </TerminalWindow>
  );
}

function HandwrittenOcrProjectCard({ project: p }: { project: Project }) {
  return (
    <TerminalWindow title="" variant="plain" className="flex h-full flex-col border-primary/30 hover:border-primary/60">
      <div className="min-w-0">
        <p className="font-mono text-xs text-primary">{p.category}</p>
        <Link to="/projects/handwritten-ocr" className="font-mono text-xl font-bold text-foreground transition-colors hover:text-primary">{p.title}</Link>
        {p.subtitle && <p className="mt-1.5 font-medium leading-6 text-foreground">{p.subtitle}</p>}
      </div>
      <p className="mt-5 text-sm leading-6 text-muted-foreground">{p.description}</p>
      {p.features && <ul className="mt-5 space-y-2 border-t border-border pt-5">{p.features.map((feature) => <li key={feature} className="flex gap-2.5 text-sm leading-6 text-muted-foreground"><Check className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden /><span>{feature}</span></li>)}</ul>}
      <ul className="mt-5 flex flex-wrap gap-1.5">{p.tech.map((technology) => <li key={technology}><Tag>{technology}</Tag></li>)}</ul>
      <div className="mt-auto flex flex-wrap gap-3 pt-6">
        <Button asChild className="h-auto min-h-11 font-mono font-normal hover:bg-primary/85"><Link to="/projects/handwritten-ocr">View Project Details<ArrowRight className="h-4 w-4" /></Link></Button>
        {p.github && <LinkButton href={p.github}><GithubIcon className="h-4 w-4" />GitHub</LinkButton>}
      </div>
    </TerminalWindow>
  );
}

function RoadObjectDetectionProjectCard({ project: p }: { project: Project }) {
  return (
    <TerminalWindow title="" variant="plain" className="flex h-full flex-col border-primary/30 hover:border-primary/60">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0"><p className="font-mono text-xs text-primary">{p.category}</p><Link to="/case-study/road-object-detection" className="font-mono text-xl font-bold text-foreground transition-colors hover:text-primary">{p.title}</Link>{p.subtitle && <p className="mt-1.5 font-medium leading-6 text-foreground">{p.subtitle}</p>}</div>
        <span className="shrink-0 rounded border border-primary/40 bg-primary/10 px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-primary">Internship</span>
      </div>
      <p className="mt-5 text-sm leading-6 text-muted-foreground">{p.description}</p>
      {p.features && <ul className="mt-5 space-y-2 border-t border-border pt-5">{p.features.map((feature) => <li key={feature} className="flex gap-2.5 text-sm leading-6 text-muted-foreground"><Check className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden />{feature}</li>)}</ul>}
      <ul className="mt-5 flex flex-wrap gap-1.5">{p.tech.map((technology) => <li key={technology}><Tag>{technology}</Tag></li>)}</ul>
      <div className="mt-auto pt-6"><Button asChild className="h-auto min-h-11 font-mono font-normal hover:bg-primary/85"><Link to="/case-study/road-object-detection">View Case Study<ArrowRight className="h-4 w-4" /></Link></Button></div>
    </TerminalWindow>
  );
}

function LinkPilotProjectCard({ project: p }: { project: Project }) {
  return (
    <TerminalWindow title="" variant="plain" className="flex h-full flex-col border-primary/30 hover:border-primary/60">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <Link to="/projects/linkpilot-ai" className="font-mono text-xl font-bold text-foreground transition-colors hover:text-primary">{p.title}</Link>
          {p.subtitle && <p className="mt-1.5 font-medium leading-6 text-foreground">{p.subtitle}</p>}
        </div>
        {p.status && <span className="shrink-0 rounded border border-warning/50 px-2 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-warning">{p.status}</span>}
      </div>
      <p className="mt-5 text-sm leading-6 text-muted-foreground">{p.description}</p>
      {p.features && <ul className="mt-5 space-y-2 border-t border-border pt-5">{p.features.map((feature) => <li key={feature} className="flex gap-2.5 text-sm leading-6 text-muted-foreground"><Check className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden /><span>{feature}</span></li>)}</ul>}
      <ul className="mt-5 flex flex-wrap gap-1.5">{(p.featuredTech ?? p.tech).map((technology) => <li key={technology}><Tag>{technology}</Tag></li>)}</ul>
      <div className="mt-auto flex flex-wrap gap-3 pt-6">
        <Button asChild className="h-auto min-h-11 font-mono font-normal hover:bg-primary/85"><Link to="/projects/linkpilot-ai">View Project Details<ArrowRight className="h-4 w-4" /></Link></Button>
        {p.github && <LinkButton href={p.github}><GithubIcon className="h-4 w-4" />GitHub</LinkButton>}
      </div>
    </TerminalWindow>
  );
}

export function Contact() {
  const [copied, setCopied] = useState(false);
  const cardClass = "flex min-h-32 min-w-0 items-start gap-4 rounded-lg border border-border bg-card p-5 transition-colors sm:p-6";
  const gmailHref = profile.email ? `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}&su=${encodeURIComponent("Portfolio Inquiry")}` : "";
  const copyEmail = async () => {
    if (!profile.email || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };
  const contacts = [
    { title: "Email", description: profile.email, href: profile.email ? `mailto:${profile.email}` : "", icon: Mail },
    { title: "LinkedIn", description: "Connect with me", href: profile.linkedin, icon: LinkedinIcon },
    { title: "GitHub", description: "Explore my repositories", href: profile.github, icon: GithubIcon },
  ];
  return (
    <Section id="contact" title={contact.title}>
      <div className="max-w-3xl">
        <p className="leading-relaxed text-muted-foreground">{contact.description}</p>
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {contacts.map(({ title, description, href, icon: Icon }) => {
            if (title === "Email") {
              return <div key={title} className={cardClass}>
                <Icon className="mt-0.5 h-6 w-6 shrink-0 text-primary" aria-hidden />
                <div className="min-w-0 flex-1"><span className="block text-base font-semibold text-foreground">{title}</span><div className="mt-2 flex flex-wrap items-center gap-2"><span className="min-w-0 break-words text-sm font-normal leading-6 text-muted-foreground [overflow-wrap:anywhere]">{description}</span><Button type="button" variant="outline" onClick={copyEmail} className="h-9 shrink-0 gap-1.5 border-primary/50 px-2.5 font-mono text-xs text-primary hover:bg-primary/10 hover:text-primary"><Copy className="h-3.5 w-3.5" />{copied ? "Email copied!" : "Copy Email"}</Button></div></div>
              </div>;
            }
            const contents = <><Icon className="mt-0.5 h-6 w-6 shrink-0 text-primary" aria-hidden /><span className="min-w-0"><span className="block text-base font-semibold text-foreground">{title}</span><span className="mt-2 block break-words text-sm font-normal leading-6 text-muted-foreground [overflow-wrap:anywhere]">{description}</span></span></>;
            return href ? (
              <Button key={title} asChild variant="ghost" className={`${cardClass} h-auto justify-start whitespace-normal text-left hover:border-primary/60 hover:bg-card [&_svg]:size-6`}>
                <a href={href} {...(href.startsWith("https://") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{contents}</a>
              </Button>
            ) : <Button key={title} disabled variant="ghost" className={`${cardClass} h-auto justify-start whitespace-normal text-left [&_svg]:size-6`}>{contents}</Button>;
          })}
          <div className={cardClass}>
            <MapPin className="mt-0.5 h-6 w-6 shrink-0 text-primary" aria-hidden />
            <div className="min-w-0"><h3 className="text-base font-semibold text-foreground">Location</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{profile.location}</p></div>
          </div>
        </div>
        <p className="mt-6 flex items-center gap-2.5 text-sm text-primary/80"><span className="h-2 w-2 shrink-0 rounded-full bg-primary" aria-hidden />{contact.availability}</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <LinkButton href={profile.email ? `mailto:${profile.email}` : ""} variant="primary"><Mail className="h-4 w-4" />Send me an email</LinkButton>
           {gmailHref && <Button asChild variant="outline" className="h-auto min-h-11 border-primary bg-transparent font-mono font-normal text-primary hover:bg-primary/10 hover:text-primary"><a href={gmailHref} target="_blank" rel="noopener noreferrer"><Mail className="h-4 w-4" />Open Gmail</a></Button>}
          <Button asChild variant="outline" className="h-auto min-h-11 border-primary bg-transparent font-mono font-normal text-primary hover:bg-primary/10 hover:text-primary"><a href={profile.resume} download><Download className="h-4 w-4" />Download Resume</a></Button>
        </div>
      </div>
    </Section>
  );
}
