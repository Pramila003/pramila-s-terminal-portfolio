import {
  CaseStudyLayout,
  CaseStudySection,
  ContentCard,
  FeatureGrid,
} from "@/components/portfolio/CaseStudyLayout";
import { linkpilotCaseStudy, projects } from "@/data/portfolio";

export function LinkPilotCaseStudy() {
  const project = projects.find((item) => item.slug === "linkpilot-ai");
  if (!project) return null;
  return (
    <CaseStudyLayout
      project={project}
      summary={{
        problem:
          "Creating technically relevant LinkedIn posts for my own projects requires repeated manual research and writing.",
        solution:
          "A personal agentic workflow is designed to collect missing context, retrieve GitHub information, generate and evaluate posts, and require approval before LinkedIn publishing.",
        contribution:
          "I am designing the agent workflow, MCP integrations, missing-information handling, state management, post evaluation and human approval flow.",
        outcome:
          "The workflow foundations are complete or under active development; post scheduling and some publishing integrations remain planned.",
      }}
    >
      <CaseStudySection index={1} id="overview-problem" title="Overview & Problem">
        <ContentCard>
          <div className="space-y-4 leading-7 text-muted-foreground">
            <p>
              LinkPilot AI is an independent personal project for automating my repetitive LinkedIn
              content creation tasks. It is not presented as a commercial or multi-user platform.
            </p>
            <p>
              The assistant collects only missing information, uses repository context when needed
              and keeps the final publishing action under human approval.
            </p>
          </div>
        </ContentCard>
      </CaseStudySection>
      <CaseStudySection index={2} id="my-contribution" title="My Contribution">
        <ul className="grid gap-3 sm:grid-cols-2">
          {[
            "Designed the agentic intent and workflow routing.",
            "Integrated GitHub MCP for repository context.",
            "Integrated LinkedIn MCP for authorized publishing operations.",
            "Designed post generation and evaluation tools.",
            "Implemented missing-information collection and state preservation.",
            "Designed preview and human approval controls.",
            "Clearly separated completed work from planned scheduling.",
          ].map((item) => (
            <li
              key={item}
              className="rounded-lg border border-border bg-card p-4 text-sm leading-6 text-muted-foreground"
            >
              {item}
            </li>
          ))}
        </ul>
      </CaseStudySection>
      <CaseStudySection index={3} id="key-features" title="Key Features">
        <FeatureGrid
          features={[
            {
              title: "Post Generation & Evaluation",
              description:
                "Generates professional posts and evaluates tone, clarity and technical relevance before refinement.",
            },
            {
              title: "GitHub Context Retrieval",
              description:
                "Uses GitHub MCP to retrieve repository information when a project-based post needs technical context.",
            },
            {
              title: "LinkedIn Publishing Integration",
              description:
                "Uses LinkedIn MCP for authorized operations on my personal account; publishing remains controlled.",
            },
            {
              title: "Stateful Information Collection",
              description:
                "Preserves previously supplied details and asks only for fields still missing.",
            },
            {
              title: "Human Approval",
              description:
                "Shows a preview and requires explicit approval before publishing or allows cancellation and editing.",
            },
          ]}
        />
      </CaseStudySection>
      <CaseStudySection index={4} id="architecture-workflow" title="Architecture & Workflow">
        <ContentCard className="bg-background/45">
          <h3 className="font-mono text-sm font-semibold text-foreground">System flow</h3>
          <ol className="mt-4 grid gap-3 sm:grid-cols-2">
            {[
              "User request",
              "Intent identification",
              "Required information validation",
              "GitHub context retrieval, when required",
              "Post generation",
              "Post evaluation",
              "Preview",
              "Human approval",
              "LinkedIn publishing",
            ].map((item, index) => (
              <li key={item} className="text-sm leading-6 text-muted-foreground">
                <span className="mr-2 font-mono text-primary">{index + 1}.</span>
                {item}
              </li>
            ))}
          </ol>
          <p className="mt-5 text-sm leading-6 text-muted-foreground">
            GitHub MCP and LinkedIn MCP are both represented in the architecture. Post scheduling is
            planned and is not described as implemented.
          </p>
        </ContentCard>
      </CaseStudySection>
      <CaseStudySection index={5} id="challenges-solutions" title="Challenges & Solutions">
        <div className="grid gap-4">
          {linkpilotCaseStudy.challenges.slice(0, 4).map((challenge) => (
            <ContentCard key={challenge.title}>
              <h3 className="font-mono text-sm font-semibold text-foreground">
                Challenge: {challenge.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                Solution: {challenge.solution}
              </p>
            </ContentCard>
          ))}
        </div>
      </CaseStudySection>
      <CaseStudySection index={6} id="results-learnings" title="Results & Learnings">
        <div className="grid gap-4 md:grid-cols-3">
          <ContentCard>
            <h3 className="font-mono text-sm text-primary">Completed foundations</h3>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              Agentic workflow design, intent handling and MCP integration work are part of the
              project foundation.
            </p>
          </ContentCard>
          <ContentCard>
            <h3 className="font-mono text-sm text-primary">Under development</h3>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              Generation, evaluation, state handling and approval are being refined as an ongoing
              personal implementation.
            </p>
          </ContentCard>
          <ContentCard>
            <h3 className="font-mono text-sm text-primary">Planned enhancements</h3>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              Post scheduling remains planned. No image or video generation feature is included.
            </p>
          </ContentCard>
        </div>
      </CaseStudySection>
    </CaseStudyLayout>
  );
}
