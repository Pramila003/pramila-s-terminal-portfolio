import { useEffect, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CircleAlert,
  CircleCheck,
  CircleDot,
  Database,
  FileText,
  GitBranch,
  ListOrdered,
  RefreshCw,
  ScanText,
  ShieldCheck,
  UserRound,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Footer } from "@/components/portfolio/Footer";
import { Navbar } from "@/components/portfolio/Navbar";
import { Tag } from "@/components/portfolio/Terminal";
import { projects, smartExamCaseStudy } from "@/data/portfolio";

const sectionTitles = [
  "Project Overview",
  "Motivation Behind the Project",
  "Problem Statement",
  "Project Objectives",
  "Technology Stack",
  "User Roles and Responsibilities",
  "Core Features",
  "OCR and Document Processing Pipeline",
  "Hybrid Answer Evaluation Mechanism",
  "Sample Evaluation Demonstration",
  "Interactive Hybrid Scoring Simulator",
  "System Architecture",
  "Database Design",
  "Technical Challenges and Design Solutions",
  "Engineering Design Decisions",
  "Current Limitations",
  "Future Enhancements",
  "Key Learnings",
  "Project Summary",
] as const;
const sectionId = (title: string) =>
  title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-xl border border-border bg-card p-5 sm:p-6 ${className}`}>
      {children}
    </div>
  );
}
function StudySection({
  number,
  title,
  children,
}: {
  number: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section
      id={sectionId(title)}
      className="scroll-mt-24 border-b border-border py-9 first:pt-0 last:border-b-0 sm:py-11"
    >
      <h2 className="font-mono text-xl font-bold leading-8 text-foreground sm:text-2xl">
        <span className="mr-2 text-primary">{number}.</span>
        {title}
      </h2>
      <div className="mt-5">{children}</div>
    </section>
  );
}
function Navigation() {
  const [active, setActive] = useState(sectionId(sectionTitles[0]));
  const [open, setOpen] = useState(false);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      let current = sectionId(sectionTitles[0]);
      for (const title of sectionTitles)
        if (document.getElementById(sectionId(title))?.getBoundingClientRect().top <= 150)
          current = sectionId(title);
      setActive(current);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);
  const links = (
    <ul className="space-y-1">
      {sectionTitles.map((title, index) => {
        const id = sectionId(title);
        return (
          <li key={title}>
            <a
              href={`#${id}`}
              onClick={() => setOpen(false)}
              aria-current={active === id ? "location" : undefined}
              className={`block rounded-md border-l-2 px-3 py-2 text-xs leading-5 transition-colors ${active === id ? "border-primary bg-primary/10 text-primary" : "border-transparent text-muted-foreground hover:border-primary/40 hover:text-primary"}`}
            >
              <span className="mr-1.5 font-mono">{String(index + 1).padStart(2, "0")}.</span>
              {title}
            </a>
          </li>
        );
      })}
    </ul>
  );
  return (
    <>
      <div className="mb-7 rounded-lg border border-border bg-card lg:hidden">
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          className="flex min-h-12 w-full items-center justify-between px-4 py-3 text-left font-mono text-sm"
        >
          <span className="flex items-center gap-2">
            <ListOrdered className="h-4 w-4 text-primary" aria-hidden />
            Project sections
          </span>
          <span className="text-primary">{open ? "−" : "+"}</span>
        </button>
        {open && <nav className="border-t border-border p-2">{links}</nav>}
      </div>
      <aside className="hidden self-start lg:sticky lg:top-24 lg:block lg:max-h-[calc(100dvh-7rem)] lg:overflow-y-auto lg:rounded-xl lg:border lg:border-border lg:bg-card lg:p-3">
        <p className="px-3 pb-3 pt-1 font-mono text-xs font-semibold uppercase tracking-wider">
          On this page
        </p>
        <nav>{links}</nav>
      </aside>
    </>
  );
}
function Arrow() {
  return (
    <div className="flex justify-center py-2 text-primary" aria-hidden>
      <ArrowDown className="h-5 w-5" />
    </div>
  );
}
function Node({
  children,
  tone = "default",
}: {
  children: ReactNode;
  tone?: "default" | "primary" | "warning";
}) {
  return (
    <div
      className={`rounded-lg border ${tone === "primary" ? "border-primary/60" : tone === "warning" ? "border-warning/60" : "border-border"} bg-card px-4 py-3 text-center font-mono text-sm font-semibold text-foreground`}
    >
      {children}
    </div>
  );
}

function Pipeline() {
  return (
    <Card className="bg-background/45">
      <div className="mb-5 flex items-center gap-2">
        <ScanText className="h-5 w-5 text-primary" aria-hidden />
        <h3 className="font-mono text-sm font-semibold text-foreground">ocr_pipeline.txt</h3>
      </div>
      <div className="mx-auto max-w-xl">
        {smartExamCaseStudy.pipeline.map((step, index) => (
          <div key={step.title}>
            <Node tone={index === smartExamCaseStudy.pipeline.length - 1 ? "primary" : "default"}>
              {String(index + 1).padStart(2, "0")}. {step.title}
            </Node>
            <p className="px-3 py-2 text-center text-xs leading-5 text-muted-foreground">
              {step.description}
            </p>
            {index < smartExamCaseStudy.pipeline.length - 1 && <Arrow />}
          </div>
        ))}
      </div>
    </Card>
  );
}
function Architecture() {
  return (
    <Card className="bg-background/45">
      <div className="mb-5 flex items-center gap-2">
        <GitBranch className="h-5 w-5 text-primary" aria-hidden />
        <h3 className="font-mono text-sm font-semibold text-foreground">
          smart_exam_architecture.txt
        </h3>
      </div>
      <p className="mb-5 text-center font-mono text-xs font-semibold uppercase tracking-wider text-primary">
        Conceptual modular web application architecture
      </p>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-lg border border-border p-4">
          <h3 className="font-mono text-sm font-semibold text-foreground">Teacher Module</h3>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            {[
              "Create examination",
              "Upload question paper",
              "Define evaluation criteria",
              "Configure keywords and model answers",
            ].map((item) => (
              <li key={item} className="flex gap-2">
                <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-lg border border-border p-4">
          <h3 className="font-mono text-sm font-semibold text-foreground">Student Module</h3>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            {["Access examination", "Upload answer sheet"].map((item) => (
              <li key={item} className="flex gap-2">
                <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-5 max-w-xl">
        <Arrow />
        <Node>Django Web Application</Node>
        <Arrow />
        <Node>Document Processing Layer</Node>
        <Arrow />
        <Node>PDF-to-Image Conversion, when required</Node>
        <Arrow />
        <Node>OpenCV Image Preprocessing</Node>
        <Arrow />
        <Node>Tesseract OCR / Pytesseract</Node>
        <Arrow />
        <Node>Extracted Text Processing</Node>
        <Arrow />
        <Node tone="primary">Answer Evaluation Engine</Node>
      </div>
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <Card className="border-primary/40">
          <h3 className="font-mono text-sm font-semibold text-primary">Keyword Matching — 40%</h3>
          <p className="mt-2 text-sm text-muted-foreground">Teacher-defined evaluation criteria</p>
        </Card>
        <Card className="border-primary/40">
          <h3 className="font-mono text-sm font-semibold text-primary">Text Similarity — 60%</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Model-answer comparison using difflib
          </p>
        </Card>
      </div>
      <div className="mx-auto mt-5 max-w-xl">
        <Arrow />
        <Node tone="primary">Hybrid Score Calculation</Node>
        <Arrow />
        <Node>Automated Result Generation</Node>
        <Arrow />
        <Node>SQLite Database</Node>
        <Arrow />
        <Node tone="warning">Teacher Review and Manual Override</Node>
        <Arrow />
        <Node tone="warning">Final Examination Result</Node>
      </div>
      <p className="mt-5 text-center text-sm text-muted-foreground">
        Teacher-defined evaluation criteria remain connected to the evaluation engine. The diagram
        is conceptual because the separate application source was not present in this portfolio
        repository.
      </p>
    </Card>
  );
}
function Simulator() {
  const [keyword, setKeyword] = useState(80);
  const [similarity, setSimilarity] = useState(75);
  const [maximum, setMaximum] = useState(10);
  const keywordContribution = keyword * 0.4;
  const similarityContribution = similarity * 0.6;
  const finalPercentage = keywordContribution + similarityContribution;
  const marks = (finalPercentage / 100) * maximum;
  const reset = () => {
    setKeyword(80);
    setSimilarity(75);
    setMaximum(10);
  };
  return (
    <Card className="border-primary/45 bg-background/45">
      <div className="flex items-center gap-2">
        <RefreshCw className="h-5 w-5 text-primary" aria-hidden />
        <div>
          <h3 className="font-mono text-base font-semibold text-foreground">
            Hybrid Evaluation Simulator
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Explore how keyword matching and text similarity contribute to automatically generated
            marks.
          </p>
        </div>
      </div>
      <div className="mt-6 grid gap-5 md:grid-cols-2">
        <label className="block text-sm text-muted-foreground">
          Keyword Matching Score: <strong className="text-foreground">{keyword}%</strong>
          <input
            aria-label="Keyword Matching Score"
            type="range"
            min="0"
            max="100"
            step="1"
            value={keyword}
            onChange={(event) => setKeyword(Number(event.target.value))}
            className="mt-3 w-full accent-primary"
          />
        </label>
        <label className="block text-sm text-muted-foreground">
          Text Similarity Score: <strong className="text-foreground">{similarity}%</strong>
          <input
            aria-label="Text Similarity Score"
            type="range"
            min="0"
            max="100"
            step="1"
            value={similarity}
            onChange={(event) => setSimilarity(Number(event.target.value))}
            className="mt-3 w-full accent-primary"
          />
        </label>
      </div>
      <label className="mt-5 block text-sm text-muted-foreground">
        Maximum Question Marks
        <select
          aria-label="Maximum Question Marks"
          value={maximum}
          onChange={(event) => setMaximum(Number(event.target.value))}
          className="mt-2 block min-h-11 w-full rounded-md border border-border bg-card px-3 text-foreground sm:w-48"
        >
          {[5, 10, 15, 20].map((value) => (
            <option key={value} value={value}>
              {value}
            </option>
          ))}
        </select>
      </label>
      <div className="mt-6">
        <div
          className="flex h-4 overflow-hidden rounded-full bg-secondary"
          aria-label="Scoring contribution bar"
        >
          <div className="bg-primary" style={{ width: `${keywordContribution}%` }} />
          <div className="bg-warning" style={{ width: `${similarityContribution}%` }} />
        </div>
        <div className="mt-2 flex flex-wrap gap-4 text-xs text-muted-foreground">
          <span>
            <i className="mr-1 inline-block h-2 w-2 rounded-full bg-primary" />
            Keyword contribution: {keywordContribution.toFixed(1)}%
          </span>
          <span>
            <i className="mr-1 inline-block h-2 w-2 rounded-full bg-warning" />
            Similarity contribution: {similarityContribution.toFixed(1)}%
          </span>
        </div>
      </div>
      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        <div className="rounded border border-border p-3">
          <p className="text-xs text-muted-foreground">Final evaluation</p>
          <p className="mt-1 font-mono text-xl text-primary">{finalPercentage.toFixed(1)}%</p>
        </div>
        <div className="rounded border border-primary/50 bg-primary/10 p-3">
          <p className="text-xs text-muted-foreground">Calculated marks</p>
          <p className="mt-1 font-mono text-2xl font-bold text-primary">
            {marks.toFixed(1)} / {maximum}
          </p>
        </div>
        <div className="rounded border border-border p-3">
          <p className="text-xs text-muted-foreground">Formula</p>
          <p className="mt-1 text-xs leading-5 text-muted-foreground">
            ({keyword}% × 0.4) + ({similarity}% × 0.6) × {maximum}
          </p>
        </div>
      </div>
      <Button
        type="button"
        variant="outline"
        onClick={reset}
        className="mt-5 min-h-11 border-primary text-primary hover:bg-primary/10"
      >
        Reset Demonstration
      </Button>
      <p className="mt-3 text-xs text-muted-foreground">
        Scoring simulator only; it does not call the OCR evaluation engine or any external API.
      </p>
    </Card>
  );
}
function EvaluationDemo() {
  return (
    <Card className="bg-background/45">
      <div className="flex items-center gap-2">
        <FileText className="h-5 w-5 text-primary" aria-hidden />
        <h3 className="font-mono text-sm font-semibold text-foreground">evaluation_demo.log</h3>
      </div>
      <p className="mt-4 rounded border border-warning/40 bg-warning/10 p-3 text-sm text-warning">
        Illustrative example rather than actual application execution output. Scores are
        demonstration values.
      </p>
      <div className="mt-5 space-y-3 text-sm leading-6 text-muted-foreground">
        <p>
          <strong className="text-foreground">Question:</strong> What is machine learning?
        </p>
        <p>
          <strong className="text-foreground">Maximum Marks:</strong> 10
        </p>
        <p>
          <strong className="text-foreground">Teacher-Defined Model Answer:</strong> Machine
          learning is a branch of artificial intelligence that enables computers to learn from data
          and improve performance without being explicitly programmed.
        </p>
        <p>
          <strong className="text-foreground">Expected Keywords:</strong> Artificial intelligence,
          Data, Learn, Performance, Programming
        </p>
        <p>
          <strong className="text-foreground">Student Answer:</strong> Machine learning is a part of
          artificial intelligence where computers learn from data and improve their performance.
        </p>
      </div>
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <ScoreBar label="Keyword Matching Score" value={80} tone="primary" />
        <ScoreBar label="Text Similarity Score" value={75} tone="warning" />
      </div>
      <div className="mt-5 rounded border border-primary/50 bg-primary/10 p-4 font-mono text-sm leading-7 text-primary">
        <p>Final Score = (0.4 × 0.80) + (0.6 × 0.75)</p>
        <p>Final Score = 0.32 + 0.45 = 0.77</p>
        <p>Final Marks = 0.77 × 10</p>
        <p className="mt-2 text-lg font-bold">Automatically Generated Marks: 7.7 / 10</p>
      </div>
      <p className="mt-4 flex items-center gap-2 text-sm text-warning">
        <CircleDot className="h-4 w-4" aria-hidden />
        Teacher Review indicator — final subjective assessment remains under teacher control.
      </p>
    </Card>
  );
}
function ScoreBar({
  label,
  value,
  tone,
}: {
  label: string;
  value: number;
  tone: "primary" | "warning";
}) {
  return (
    <div>
      <div className="flex justify-between text-xs text-muted-foreground">
        <span>{label}</span>
        <span>{value}%</span>
      </div>
      <div className="mt-2 h-2 overflow-hidden rounded-full bg-secondary">
        <div
          className={`h-full ${tone === "primary" ? "bg-primary" : "bg-warning"}`}
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}

export function SmartExamCaseStudy() {
  const project = projects.find((item) => item.slug === "smart-exam-evaluator");
  if (!project) return null;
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
          <p className="font-mono text-sm font-medium text-primary">Academic Project</p>
          <h1 className="mt-4 font-mono text-3xl font-bold leading-tight text-foreground sm:text-4xl lg:text-5xl">
            {project.title}
          </h1>
          <p className="mt-3 text-lg leading-7 text-muted-foreground sm:text-xl">
            {project.subtitle}
          </p>
        </header>
        <div className="mt-9 lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] lg:items-start lg:gap-8 xl:grid-cols-[17rem_minmax(0,1fr)] xl:gap-10">
          <Navigation />
          <div className="min-w-0">
            <StudySection number="01" title="Project Overview">
              <Card>
                <div className="space-y-4 leading-7 text-muted-foreground">
                  {smartExamCaseStudy.overview.map((item) => (
                    <p key={item}>{item}</p>
                  ))}
                </div>
              </Card>
            </StudySection>
            <StudySection number="02" title="Motivation Behind the Project">
              <Card>
                <div className="space-y-4 leading-7 text-muted-foreground">
                  {smartExamCaseStudy.motivation.map((item) => (
                    <p key={item}>{item}</p>
                  ))}
                </div>
              </Card>
            </StudySection>
            <StudySection number="03" title="Problem Statement">
              <Card>
                <p className="leading-7 text-muted-foreground">
                  Traditional answer sheet evaluation involves several challenges:
                </p>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {smartExamCaseStudy.problem.map((item) => (
                    <li key={item} className="flex gap-3 text-sm leading-6 text-muted-foreground">
                      <CircleAlert className="mt-1 h-4 w-4 shrink-0 text-warning" aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 leading-7 text-muted-foreground">
                  Smart Exam Evaluator addresses these challenges through document processing,
                  automated scoring, structured examination management and teacher-controlled
                  evaluation.
                </p>
              </Card>
            </StudySection>
            <StudySection number="04" title="Project Objectives">
              <ul className="grid gap-3 sm:grid-cols-2">
                {smartExamCaseStudy.objectives.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 rounded-lg border border-border bg-card p-4 text-sm leading-6 text-muted-foreground"
                  >
                    <CircleCheck className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            </StudySection>
            <StudySection number="05" title="Technology Stack">
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {smartExamCaseStudy.technologies.map((group) => (
                  <Card key={group.title} className="h-full border-primary/20">
                    <h3 className="font-mono text-sm font-semibold text-foreground">
                      {group.title}
                    </h3>
                    <ul className="mt-3 flex flex-wrap gap-1.5">
                      {group.items.map((item) => (
                        <li key={item}>
                          <Tag>{item}</Tag>
                        </li>
                      ))}
                    </ul>
                  </Card>
                ))}
              </div>
              <p className="mt-4 text-sm leading-6 text-muted-foreground">
                These technologies are based on the project requirements and existing portfolio
                metadata; the separate application source was not available in this repository.
              </p>
            </StudySection>
            <StudySection number="06" title="User Roles and Responsibilities">
              <div className="grid gap-4 md:grid-cols-2">
                {smartExamCaseStudy.roles.map((role) => (
                  <Card key={role.title} className="h-full">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-primary/30 bg-primary/10 text-primary">
                        {role.icon === "teacher" ? (
                          <Users className="h-5 w-5" aria-hidden />
                        ) : (
                          <UserRound className="h-5 w-5" aria-hidden />
                        )}
                      </span>
                      <h3 className="font-mono text-base font-semibold text-foreground">
                        {role.title}
                      </h3>
                    </div>
                    <ul className="mt-4 space-y-2">
                      {role.responsibilities.map((item) => (
                        <li
                          key={item}
                          className="flex gap-2 text-sm leading-6 text-muted-foreground"
                        >
                          <Check className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </Card>
                ))}
              </div>
            </StudySection>
            <StudySection number="07" title="Core Features">
              <div className="grid gap-4 sm:grid-cols-2">
                {smartExamCaseStudy.features.map((feature) => (
                  <Card key={feature.title} className="h-full">
                    <h3 className="font-mono text-sm font-semibold text-foreground">
                      {feature.title}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-muted-foreground">
                      {feature.description}
                    </p>
                  </Card>
                ))}
              </div>
            </StudySection>
            <StudySection number="08" title="OCR and Document Processing Pipeline">
              <Pipeline />
            </StudySection>
            <StudySection number="09" title="Hybrid Answer Evaluation Mechanism">
              <Card className="border-primary/50 bg-primary/5">
                <h3 className="font-mono text-lg font-semibold text-primary">
                  Main technical contribution
                </h3>
                <div className="mt-5 grid gap-4 md:grid-cols-2">
                  <Card>
                    <h4 className="font-mono text-sm font-semibold text-foreground">
                      Keyword Matching
                    </h4>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      Teacher-defined keywords are checked against the student's answer to identify
                      important concepts.
                    </p>
                    <p className="mt-3 font-mono text-sm text-primary">40% weight</p>
                  </Card>
                  <Card>
                    <h4 className="font-mono text-sm font-semibold text-foreground">
                      Text Similarity
                    </h4>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      The student's answer is compared with the model answer using Python's difflib
                      library. This measures textual resemblance, not semantic understanding.
                    </p>
                    <p className="mt-3 font-mono text-sm text-warning">60% weight</p>
                  </Card>
                </div>
                <div className="mt-5 rounded border border-primary/50 bg-card p-4 text-center font-mono text-base leading-8 text-primary sm:text-lg">
                  <p>Final Score = (0.4 × Keyword Score) + (0.6 × Similarity Score)</p>
                  <p>Final Marks = Final Score × Maximum Question Marks</p>
                </div>
                <p className="mt-5 text-sm leading-7 text-muted-foreground">
                  Both input scores must be normalized between 0 and 1. Keyword matching alone may
                  reward terms without a meaningful explanation, while text similarity may penalize
                  different wording. Hybrid scoring is more balanced but does not fully understand
                  semantic meaning or guarantee factual correctness, so teacher review remains
                  important.
                </p>
              </Card>
            </StudySection>
            <StudySection number="10" title="Sample Evaluation Demonstration">
              <EvaluationDemo />
            </StudySection>
            <StudySection number="11" title="Interactive Hybrid Scoring Simulator">
              <Simulator />
            </StudySection>
            <StudySection number="12" title="System Architecture">
              <Architecture />
            </StudySection>
            <StudySection number="13" title="Database Design">
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {smartExamCaseStudy.architectureModels.map((model) => (
                  <Card key={model.title} className="h-full">
                    <Database className="h-5 w-5 text-primary" aria-hidden />
                    <h3 className="mt-3 font-mono text-sm font-semibold text-foreground">
                      {model.title}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-muted-foreground">
                      {model.description}
                    </p>
                  </Card>
                ))}
              </div>
              <Card className="mt-5 bg-background/45">
                <h3 className="font-mono text-sm font-semibold text-foreground">
                  database_schema.txt
                </h3>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                  Conceptual database model cards are shown because the separate Django models.py
                  source was not available. No exact fields, keys, cardinalities or relationships
                  are claimed.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {smartExamCaseStudy.architectureModels.map((model) => (
                    <Tag key={model.title}>{model.title}</Tag>
                  ))}
                </div>
              </Card>
            </StudySection>
            <StudySection number="14" title="Application Screenshots">
              <Card className="border-border bg-background/45">
                <p className="text-sm leading-7 text-muted-foreground">
                  No verified Smart Exam Evaluator screenshots are available in the project assets,
                  so the gallery is intentionally hidden. Actual screenshots can be added later
                  without displaying placeholders.
                </p>
              </Card>
            </StudySection>
            <StudySection number="15" title="Technical Challenges and Design Solutions">
              <div className="space-y-5">
                {smartExamCaseStudy.challenges.map((challenge, index) => (
                  <Card key={challenge.title}>
                    <h3 className="font-mono text-base font-semibold text-foreground">
                      <span className="mr-2 text-primary">
                        Challenge {String(index + 1).padStart(2, "0")}
                      </span>
                      — {challenge.title}
                    </h3>
                    <div className="mt-5">
                      <div className="flex items-center gap-2">
                        <CircleAlert className="h-4 w-4 text-warning" aria-hidden />
                        <h4 className="font-mono text-sm font-semibold text-warning">Problem</h4>
                      </div>
                      <p className="mt-2 text-sm leading-7 text-muted-foreground">
                        {challenge.problem}
                      </p>
                    </div>
                    <div className="my-5 border-t border-border" />
                    <div className="flex items-center gap-2">
                      <CircleCheck className="h-4 w-4 text-primary" aria-hidden />
                      <h4 className="font-mono text-sm font-semibold text-primary">
                        Design Solution
                      </h4>
                    </div>
                    <p className="mt-2 text-sm leading-7 text-muted-foreground">
                      {challenge.solution}
                    </p>
                  </Card>
                ))}
              </div>
            </StudySection>
            <StudySection number="16" title="Engineering Design Decisions">
              <div className="grid gap-4 sm:grid-cols-2">
                {smartExamCaseStudy.decisions.map((decision) => (
                  <Card key={decision.title} className="h-full">
                    <h3 className="font-mono text-sm font-semibold text-foreground">
                      {decision.title}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-muted-foreground">
                      {decision.description}
                    </p>
                  </Card>
                ))}
              </div>
            </StudySection>
            <StudySection number="17" title="Current Limitations">
              <Card className="border-warning/40 bg-warning/5">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="h-5 w-5 text-warning" aria-hidden />
                  <h3 className="font-mono text-sm font-semibold text-warning">
                    Teacher supervision remains necessary
                  </h3>
                </div>
                <ul className="mt-4 space-y-3">
                  {smartExamCaseStudy.limitations.map((item) => (
                    <li key={item} className="flex gap-3 text-sm leading-6 text-muted-foreground">
                      <CircleAlert className="mt-1 h-4 w-4 shrink-0 text-warning" aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 text-sm font-medium text-warning">
                  This application is not presented as a complete replacement for teachers.
                </p>
              </Card>
            </StudySection>
            <StudySection number="18" title="Future Enhancements">
              <ul className="grid gap-3 sm:grid-cols-2">
                {smartExamCaseStudy.future.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 rounded-lg border border-warning/25 bg-card p-4 text-sm leading-6 text-muted-foreground"
                  >
                    <RefreshCw className="mt-1 h-4 w-4 shrink-0 text-warning" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            </StudySection>
            <StudySection number="19" title="Key Learnings">
              <Card>
                <BookOpen className="h-6 w-6 text-primary" aria-hidden />
                <p className="mt-4 leading-7 text-muted-foreground">
                  {smartExamCaseStudy.learnings}
                </p>
              </Card>
            </StudySection>
            <StudySection number="20" title="Project Summary">
              <Card>
                <FileText className="h-6 w-6 text-primary" aria-hidden />
                <p className="mt-4 leading-7 text-muted-foreground">{smartExamCaseStudy.summary}</p>
              </Card>
            </StudySection>
            <div className="pt-8">
              <Button
                asChild
                variant="outline"
                className="h-auto min-h-11 border-primary font-mono font-normal text-primary hover:bg-primary/10 hover:text-primary"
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
