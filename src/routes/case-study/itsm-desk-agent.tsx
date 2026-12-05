import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowDown, ArrowRight } from "lucide-react";
import { Navbar } from "@/components/portfolio/Navbar";
import { Footer } from "@/components/portfolio/Footer";
import { Tag, TerminalWindow } from "@/components/portfolio/Terminal";
import { projects } from "@/data/portfolio";

const title = "Building Reliable Agentic AI Workflows for IT Service Management";

export const Route = createFileRoute("/case-study/itsm-desk-agent")({
  head: () => ({
    meta: [
      { title: "ITSM Desk Agent Case Study — Pramila Yamgar" },
      { name: "description", content: "How deterministic workflows, agentic fallback and human confirmation make an ITSM AI agent reliable." },
      { property: "og:title", content: title },
      { property: "og:description", content: "Case study: deterministic and agentic workflows for IT service management." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CaseStudy,
});

const flow = ["User Request", "Intent Identification", "Deterministic Workflow", "Information Collection", "Validation", "Human Confirmation", "Backend API", "Result"];

const explainers = [
  { q: "Why deterministic workflows improve reliability", a: "A fixed sequence of steps mirrors the established manual business process. The agent cannot skip or reorder required questions, so every conversation follows the same predictable path and produces consistent results." },
  { q: "How agentic execution provides flexibility", a: "When a user interrupts the flow or a step fails, an agentic tool-based mechanism can reason about the current state and choose suitable tools to recover — without abandoning the conversation." },
  { q: "Why human confirmation is important", a: "Creating a service is an action with real consequences. Showing a summary and asking the user to confirm before calling the backend keeps a person in control and prevents unintended changes." },
  { q: "How structured validation prevents incomplete service creation", a: "Each input is checked against a structured schema before moving on. Missing or invalid fields are asked for again, so the backend is only called once all required information is present and valid." },
];

function CaseStudy() {
  const project = projects.find((p) => p.slug === "itsm-desk-agent");
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
        <Link to="/" hash="projects" className="inline-flex items-center gap-2 font-mono text-sm text-muted-foreground hover:text-primary">
          <ArrowLeft className="h-4 w-4" />cd ../projects
        </Link>
        <p className="mt-8 font-mono text-sm text-primary">$ cat case-study/itsm-desk-agent.md</p>
        <h1 className="mt-3 font-mono text-3xl font-bold leading-tight text-foreground sm:text-4xl">{title}</h1>
        <p className="mt-3 text-muted-foreground">ITSM Desk Agent · Professional Experience</p>
        {project && <ul className="mt-4 flex flex-wrap gap-1.5">{project.tech.map((t) => <li key={t}><Tag>{t}</Tag></li>)}</ul>}

        <div className="mt-10 space-y-6">
          <TerminalWindow title="01_problem.md">
            <h2 className="font-mono text-lg font-semibold text-foreground">Problem</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">LLM-driven service creation can become unpredictable when the agent independently decides which information to collect and in what order. This can result in missing required fields, inconsistent interactions and deviations from established business processes.</p>
          </TerminalWindow>
          <TerminalWindow title="02_solution.md">
            <h2 className="font-mono text-lg font-semibold text-foreground">Solution</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">Designed a deterministic workflow that follows predefined service creation steps aligned with the existing manual business process.</p>
            <p className="mt-3 leading-relaxed text-muted-foreground">The workflow collects required information, validates inputs, preserves conversation state and requests human confirmation before performing service creation.</p>
          </TerminalWindow>
          <TerminalWindow title="03_fallback.md">
            <h2 className="font-mono text-lg font-semibold text-foreground">Fallback Mechanism</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">When the predefined workflow cannot continue because of an interruption or execution failure, an alternative agentic tool-based mechanism provides a recovery path while preserving required validation and confirmation rules.</p>
          </TerminalWindow>
          <TerminalWindow title="04_architecture.txt">
            <h2 className="font-mono text-lg font-semibold text-foreground">Architecture</h2>
            <div className="mt-5 grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
              <ol className="flex flex-col items-start gap-1 font-mono text-sm">
                {flow.map((step, i) => (
                  <li key={step} className="flex flex-col items-start">
                    <span className={`rounded border px-3 py-1.5 ${i === 2 ? "border-primary text-primary" : "border-border text-foreground"}`}>{step}</span>
                    {i < flow.length - 1 && <ArrowDown className="my-1 ml-4 h-4 w-4 text-muted-foreground" aria-hidden />}
                  </li>
                ))}
              </ol>
              <div className="self-center rounded-md border border-dashed border-warning/60 p-4 font-mono text-sm">
                <p className="text-warning">// fallback branch</p>
                <p className="mt-3 text-foreground">Deterministic Workflow</p>
                <p className="mt-1 text-muted-foreground">↳ interruption or execution failure</p>
                <p className="mt-2 flex items-center gap-2 text-foreground"><ArrowRight className="h-4 w-4 text-warning" aria-hidden />Agentic Tool Execution</p>
                <p className="mt-2 flex items-center gap-2 text-foreground"><ArrowRight className="h-4 w-4 text-warning" aria-hidden />Validation → Human Confirmation</p>
                <p className="mt-2 flex items-center gap-2 text-foreground"><ArrowRight className="h-4 w-4 text-warning" aria-hidden />Backend API → Result</p>
              </div>
            </div>
          </TerminalWindow>
          <div className="grid gap-5 sm:grid-cols-2">
            {explainers.map((e, i) => (
              <TerminalWindow key={e.q} title={`0${i + 5}_notes.md`}>
                <h3 className="font-mono font-semibold text-primary">{e.q}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{e.a}</p>
              </TerminalWindow>
            ))}
          </div>
          <p className="font-mono text-xs text-muted-foreground">// Confidential company details, internal endpoints, source code and proprietary business rules are intentionally omitted.</p>
        </div>
      </main>
      <Footer />
    </>
  );
}
