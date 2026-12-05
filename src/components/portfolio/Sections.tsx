import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Download, Mail, Briefcase, GraduationCap, FileText } from "lucide-react";
import { about, education, experience, profile, projects, skills, type Project } from "@/data/portfolio";
import { LinkButton, Section, Tag, TerminalWindow } from "./Terminal";
import { TypingRoles } from "./TypingRoles";
import { GithubIcon, LinkedinIcon } from "./Icons";

export function Hero() {
  return (
    <section id="home" className="scroll-mt-20 py-16 sm:py-24">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <TerminalWindow title="pramila@portfolio: ~">
          <div className="font-mono">
            <p className="text-sm text-muted-foreground"><span className="text-primary">$</span> whoami</p>
            <h1 className="mt-4 text-4xl font-bold text-foreground sm:text-5xl lg:text-6xl">{profile.name}</h1>
            <p className="mt-3 text-lg text-foreground sm:text-xl">{profile.headline}</p>
            <p className="mt-2 min-h-[1.75rem] text-base sm:text-lg"><span className="text-muted-foreground">&gt; </span><TypingRoles roles={profile.roles} /></p>
          </div>
          <p className="mt-6 max-w-3xl leading-relaxed text-muted-foreground">{profile.description}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/" hash="projects" className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 font-mono text-sm text-primary-foreground transition-colors hover:bg-primary/85">
              View Projects <ArrowRight className="h-4 w-4" />
            </Link>
            <LinkButton href={profile.resume} download><Download className="h-4 w-4" />Download Resume</LinkButton>
            <Link to="/" hash="contact" className="inline-flex items-center gap-2 rounded-md border border-border px-4 py-2 font-mono text-sm text-foreground transition-colors hover:border-primary hover:text-primary">
              <Mail className="h-4 w-4" />Contact Me
            </Link>
          </div>
          <div className="mt-6 flex gap-4">
            <SocialIcon href={profile.github} label="GitHub"><GithubIcon /></SocialIcon>
            <SocialIcon href={profile.linkedin} label="LinkedIn"><LinkedinIcon /></SocialIcon>
          </div>
        </TerminalWindow>
      </motion.div>
    </section>
  );
}

function SocialIcon({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  if (!href) return <span title={`${label} link coming soon`} aria-label={`${label} (link coming soon)`} className="text-muted-foreground/50">{children}</span>;
  return <a href={href} target="_blank" rel="noreferrer" aria-label={label} className="text-muted-foreground transition-colors hover:text-primary">{children}</a>;
}

export function About() {
  return (
    <Section id="about" command="cat about.md" title="About Me">
      <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <TerminalWindow title="about.md">
          <div className="space-y-4 leading-relaxed text-muted-foreground">{about.map((p) => <p key={p}>{p}</p>)}</div>
        </TerminalWindow>
        <TerminalWindow title="education.json">
          <GraduationCap className="h-6 w-6 text-primary" aria-hidden />
          <h3 className="mt-3 font-mono font-semibold text-foreground">{education.degree}</h3>
          <p className="mt-2 text-sm text-muted-foreground">{education.school}</p>
          <p className="mt-2 font-mono text-sm text-primary">{education.status}</p>
        </TerminalWindow>
      </div>
    </Section>
  );
}

export function Skills() {
  return (
    <Section id="skills" command="ls ~/skills" title="Technical Skills">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((g) => (
          <TerminalWindow key={g.file} title={`${g.file}.txt`}>
            <h3 className="font-mono text-sm font-semibold text-primary">{g.title}</h3>
            <ul className="mt-3 flex flex-wrap gap-2">{g.items.map((s) => <li key={s}><Tag>{s}</Tag></li>)}</ul>
          </TerminalWindow>
        ))}
      </div>
    </Section>
  );
}

export function Experience() {
  const { current, training } = experience;
  return (
    <Section id="experience" command="git log --experience" title="Professional Experience">
      <div className="space-y-6">
        <TerminalWindow title="current_internship.log">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0">
              <h3 className="font-mono text-lg font-semibold text-foreground">{current.role}</h3>
              <p className="text-muted-foreground">{current.company}</p>
            </div>
            <p className="shrink-0 font-mono text-sm text-muted-foreground">{current.dates}</p>
          </div>
          <p className="mt-4 font-mono text-sm"><span className="text-muted-foreground">project: </span><span className="text-primary">{current.project}</span></p>
          <ul className="mt-3 space-y-2">
            {current.points.map((p) => <li key={p} className="flex gap-2 text-muted-foreground"><span className="font-mono text-primary">›</span>{p}</li>)}
          </ul>
        </TerminalWindow>
        <TerminalWindow title="training.log">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0">
              <h3 className="font-mono font-semibold text-foreground"><Briefcase className="mr-2 inline h-4 w-4 text-primary" aria-hidden />{training.title}</h3>
              <p className="text-muted-foreground">{training.org}</p>
            </div>
            <p className="shrink-0 font-mono text-sm text-muted-foreground">{training.dates} · {training.location}</p>
          </div>
        </TerminalWindow>
      </div>
    </Section>
  );
}

export const projectFilters = ["All", "Professional", "Personal", "Academic", "Machine Learning"] as const;

export function Projects({ filter }: { filter: string }) {
  const shown = filter === "All" ? projects : projects.filter((p) => p.filter === filter);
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

function ProjectCard({ project: p }: { project: Project }) {
  return (
    <TerminalWindow title={`${p.slug}/README.md`} className="flex h-full flex-col">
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
        ) : (
          <LinkButton href={p.github ?? ""}><GithubIcon className="h-4 w-4" />GitHub</LinkButton>
        )}
      </div>
    </TerminalWindow>
  );
}

export function Contact() {
  return (
    <Section id="contact" command="./contact.sh" title="Get In Touch">
      <TerminalWindow title="contact.sh">
        <p className="max-w-2xl leading-relaxed text-muted-foreground">
          Interested in AI development, backend engineering and intelligent automation opportunities. Let's connect and build something meaningful.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <LinkButton href={profile.email ? `mailto:${profile.email}` : ""} variant="primary"><Mail className="h-4 w-4" />Email</LinkButton>
          <LinkButton href={profile.linkedin}><LinkedinIcon className="h-4 w-4" />LinkedIn</LinkButton>
          <LinkButton href={profile.github}><GithubIcon className="h-4 w-4" />GitHub</LinkButton>
          <LinkButton href={profile.resume}><FileText className="h-4 w-4" />Resume</LinkButton>
        </div>
      </TerminalWindow>
    </Section>
  );
}
