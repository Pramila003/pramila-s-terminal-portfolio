import { ArrowDown, ArrowRight, Check, GitBranch, ShieldCheck } from "lucide-react";
import { itsmCaseStudy } from "@/data/portfolio";

function FlowArrow({ tone = "primary", label }: { tone?: "primary" | "warning" | "muted"; label?: string }) {
  const color = tone === "primary" ? "text-primary" : tone === "warning" ? "text-warning" : "text-muted-foreground";
  return (
    <div className={`flex flex-col items-center gap-1 py-1 ${color}`} aria-hidden>
      {label && <span className="rounded border border-current bg-background px-2 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider">{label}</span>}
      <ArrowDown className="h-5 w-5" />
    </div>
  );
}

function FlowNode({ title, subtitle, tone = "default" }: { title: string; subtitle?: string; tone?: "default" | "primary" | "warning" }) {
  const border = tone === "primary" ? "border-primary/60" : tone === "warning" ? "border-warning/60" : "border-border";
  return (
    <div className={`w-full rounded-lg border ${border} bg-card px-4 py-3 text-center shadow-sm`}>
      <p className="font-mono text-sm font-semibold text-foreground">{title}</p>
      {subtitle && <p className="mt-1 text-xs leading-5 text-muted-foreground">{subtitle}</p>}
    </div>
  );
}

function WorkflowBranch({ title, steps, tone }: { title: string; steps: readonly string[]; tone: "primary" | "warning" }) {
  const primary = tone === "primary";
  return (
    <div className={`h-full rounded-lg border ${primary ? "border-primary/45" : "border-warning/45"} bg-background/40 p-4 sm:p-5`}>
      <h3 className={`font-mono text-sm font-semibold ${primary ? "text-primary" : "text-warning"}`}>{title}</h3>
      <ol className="mt-4 space-y-3">
        {steps.map((step) => (
          <li key={step} className="flex gap-2.5 text-sm leading-6 text-muted-foreground">
            <ArrowRight className={`mt-1 h-4 w-4 shrink-0 ${primary ? "text-primary" : "text-warning"}`} aria-hidden />
            <span>{step}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function WorkflowDiagram() {
  const workflow = itsmCaseStudy.workflow;
  return (
    <figure className="rounded-xl border border-border bg-background/45 p-4 sm:p-6">
      <h3 className="text-center font-mono text-base font-semibold text-foreground">Structured Service Creation Workflow</h3>
      <div className="mx-auto mt-6 max-w-xl">
        <FlowNode title="1. User Request" />
        <FlowArrow />
        <FlowNode title="2. Intent Identification" />
        <FlowArrow />
        <FlowNode title="3. Predefined Service Creation Workflow" tone="primary" />
        <FlowArrow />
        <FlowNode title="4. Collect Required Information" />
        <FlowArrow />
        <div className="mx-auto flex h-36 w-36 items-center justify-center rotate-45 border-2 border-primary/60 bg-card p-3 sm:h-40 sm:w-40">
          <p className="-rotate-45 text-center font-mono text-xs font-semibold leading-5 text-foreground">5. Can the workflow continue?</p>
        </div>
      </div>

      <div className="mt-7 grid gap-5 md:grid-cols-2">
        <div>
          <FlowArrow label="Yes" />
          <WorkflowBranch title="Primary Execution Path" steps={workflow.primary} tone="primary" />
        </div>
        <div>
          <FlowArrow label="No" tone="warning" />
          <WorkflowBranch title="Alternative Execution Path" steps={workflow.fallback} tone="warning" />
        </div>
      </div>

      <div className="grid md:grid-cols-2">
        <FlowArrow />
        <FlowArrow tone="warning" />
      </div>
      <div className="mx-auto max-w-xl">
        <FlowNode title="Required Validation" subtitle="Missing mandatory information is requested before proceeding." tone="primary" />
        <FlowArrow />
        <FlowNode title="Human Confirmation" subtitle="The user reviews the service information. Approval is required before execution." tone="primary" />
        <FlowArrow />
        <FlowNode title="Backend API Operation" subtitle="Executes only after user approval." />
        <FlowArrow />
        <FlowNode title="Service Creation Response" subtitle="Both paths return the result without bypassing validation or confirmation." />
      </div>
      <figcaption className="mx-auto mt-6 max-w-3xl border-t border-border pt-4 text-center text-sm leading-6 text-muted-foreground">{workflow.caption}</figcaption>
    </figure>
  );
}

function ArchitectureNode({ name, subtitle, className = "" }: { name: string; subtitle: string; className?: string }) {
  return (
    <div className={`rounded-lg border border-primary/35 bg-card px-4 py-3 text-center ${className}`}>
      <p className="font-mono text-sm font-semibold text-foreground">{name}</p>
      <p className="mt-1 text-xs leading-5 text-muted-foreground">{subtitle}</p>
    </div>
  );
}

function LayerLabel({ children }: { children: string }) {
  return <p className="mb-2 text-center font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-primary">{children}</p>;
}

function RelationshipFlow({ items, tone = "primary" }: { items: string[]; tone?: "primary" | "warning" }) {
  return (
    <div className={`flex flex-col items-center justify-center gap-2 rounded-lg border ${tone === "primary" ? "border-primary/30" : "border-warning/30"} bg-background/50 p-3 sm:flex-row sm:flex-wrap`}>
      {items.map((item, index) => (
        <div key={item} className="flex flex-col items-center gap-2 sm:flex-row">
          {index > 0 && <ArrowRight className={`h-4 w-4 rotate-90 sm:rotate-0 ${tone === "primary" ? "text-primary" : "text-warning"}`} aria-hidden />}
          <span className="text-center font-mono text-xs text-foreground">{item}</span>
        </div>
      ))}
    </div>
  );
}

export function ArchitectureDiagram() {
  const architecture = itsmCaseStudy.architecture;
  return (
    <figure className="rounded-xl border border-border bg-background/45 p-4 sm:p-6">
      <div className="mx-auto max-w-md">
        <LayerLabel>Presentation Layer</LayerLabel>
        <ArchitectureNode {...architecture.presentation} />
        <FlowArrow />
        <LayerLabel>AI Service Layer</LayerLabel>
        <ArchitectureNode {...architecture.service} />
        <FlowArrow />
        <LayerLabel>Routing Layer</LayerLabel>
        <ArchitectureNode {...architecture.routing} />
        <FlowArrow />
      </div>

      <LayerLabel>Execution Layer</LayerLabel>
      <div className="grid gap-3 sm:grid-cols-3">
        {architecture.execution.map((node) => <ArchitectureNode key={node.name} {...node} />)}
      </div>
      <FlowArrow />

      <LayerLabel>Tool and Integration Layer</LayerLabel>
      <div className="grid gap-3 sm:grid-cols-3">
        {architecture.tools.map((node) => <ArchitectureNode key={node.name} {...node} />)}
      </div>

      <div className="mt-5 grid gap-3 lg:grid-cols-2">
        <RelationshipFlow items={["Agentic Engine — LangGraph", "Custom Tools", "Backend APIs — Node.js", "MongoDB — ITSM Records"]} />
        <RelationshipFlow items={["Suggestive Engine", "Qdrant — Vector Search"]} />
      </div>
      <div className="mx-auto mt-3 max-w-md">
        <RelationshipFlow items={["Deterministic Engine", "Predefined operations"]} />
      </div>

      <FlowArrow />
      <div className="mx-auto max-w-md">
        <LayerLabel>Data Layer</LayerLabel>
        <ArchitectureNode {...architecture.data} />
      </div>
      <div className="mx-auto mt-4 flex max-w-2xl items-start justify-center gap-2 rounded-lg border border-border bg-card/60 px-4 py-3 text-center text-sm leading-6 text-muted-foreground">
        <ShieldCheck className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden />
        <span>Results return through the FastAPI AI service to the React conversational interface.</span>
      </div>
      <figcaption className="mx-auto mt-6 max-w-3xl border-t border-border pt-4 text-center text-sm leading-6 text-muted-foreground">{architecture.caption}</figcaption>
    </figure>
  );
}

export function ApprovalRules() {
  return (
    <ul className="mt-5 grid gap-3 sm:grid-cols-2">
      <li className="flex gap-3 rounded-lg border border-border bg-card p-4 text-sm leading-6 text-muted-foreground"><Check className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden />Both execution paths maintain required validation and human confirmation.</li>
      <li className="flex gap-3 rounded-lg border border-border bg-card p-4 text-sm leading-6 text-muted-foreground"><GitBranch className="mt-1 h-4 w-4 shrink-0 text-warning" aria-hidden />If the user has not approved the operation, the backend operation is not executed.</li>
    </ul>
  );
}
