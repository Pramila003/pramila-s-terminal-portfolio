import {
  CaseStudyLayout,
  CaseStudySection,
  ContentCard,
  FeatureGrid,
} from "@/components/portfolio/CaseStudyLayout";
import { ArchitectureDiagram } from "@/components/portfolio/ItsmDiagrams";
import { itsmCaseStudy, projects } from "@/data/portfolio";

export function ItsmCaseStudy() {
  const project = projects.find((item) => item.slug === "itsm-desk-agent");
  if (!project) return null;
  return (
    <CaseStudyLayout
      project={project}
      summary={{
        problem:
          "Enterprise ITSM operations become unreliable when LLM workflows skip required fields or ask questions in inconsistent sequences.",
        solution:
          "A hybrid assistant combines deterministic, suggestive and LangGraph-based agentic execution for controlled and flexible service operations.",
        contribution:
          "I worked on workflow design, structured service creation, semantic retrieval, state management, fallback execution and human confirmation.",
        outcome:
          "The project demonstrates controlled workflow execution and more reliable service interactions for technical evaluation.",
      }}
      confidentiality="Proprietary source code, internal endpoints and company information are intentionally excluded."
    >
      <CaseStudySection index={1} id="overview-problem" title="Overview & Problem">
        <ContentCard>
          <div className="space-y-4 leading-7 text-muted-foreground">
            <p>
              {itsmCaseStudy.overview[0]} {itsmCaseStudy.overview[1]}
            </p>
            <p>
              Purely autonomous LLM execution can skip required fields or change the question
              sequence. The system balances flexible AI interaction with predefined service
              workflows and user control.
            </p>
          </div>
        </ContentCard>
      </CaseStudySection>
      <CaseStudySection index={2} id="my-contribution" title="My Contribution">
        <ul className="grid gap-3 sm:grid-cols-2">
          {[
            "Designed deterministic, suggestive and agentic workflow paths.",
            "Implemented structured service creation aligned with the manual process.",
            "Designed agentic fallback for interruptions and failures.",
            "Integrated keyword and embedding-based intent identification.",
            "Implemented semantic retrieval and ticket recommendations.",
            "Integrated human confirmation and conversational state management.",
            "Worked on LangGraph tools and FastAPI/Node.js integration.",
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
              title: "Hybrid AI Architecture",
              description:
                "Combines deterministic processing, semantic retrieval and LangGraph-orchestrated agentic execution.",
            },
            {
              title: "Structured Service Creation",
              description:
                "Follows the required workflow sequence, validates fields and provides an agentic fallback for interruptions.",
            },
            {
              title: "Semantic Search & Ticket Recommendations",
              description:
                "Uses keyword matching and embedding-based intent identification with MongoDB and Qdrant-backed retrieval.",
            },
            {
              title: "Human Confirmation",
              description:
                "Requires review and approval before critical service operations are executed.",
            },
            {
              title: "Stateful Multilingual Conversations",
              description:
                "Preserves workflow context across turns and supports multilingual interaction with standardized backend records.",
            },
          ]}
        />
      </CaseStudySection>
      <CaseStudySection index={4} id="architecture-workflow" title="Architecture & Workflow">
        <ArchitectureDiagram />
        <ContentCard className="mt-5">
          <h3 className="font-mono text-sm font-semibold text-foreground">Execution workflow</h3>
          <ol className="mt-4 grid gap-3 sm:grid-cols-2">
            {[
              "User request → intent identification",
              "Select deterministic, suggestive or agentic execution",
              "Follow predefined service fields and validation",
              "Retrieve context with MongoDB or Qdrant",
              "Handle interruptions with LangGraph tools",
              "Pause for missing information or human approval",
              "Execute through Node.js backend APIs",
            ].map((item, index) => (
              <li key={item} className="text-sm leading-6 text-muted-foreground">
                <span className="mr-2 font-mono text-primary">{index + 1}.</span>
                {item}
              </li>
            ))}
          </ol>
        </ContentCard>
      </CaseStudySection>
      <CaseStudySection index={5} id="challenges-solutions" title="Challenges & Solutions">
        <div className="grid gap-4">
          {itsmCaseStudy.challenges.slice(0, 3).map((challenge) => (
            <ContentCard key={challenge.title}>
              <h3 className="font-mono text-sm font-semibold text-foreground">
                Challenge: {challenge.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                Solution: {challenge.solution[0]}
              </p>
            </ContentCard>
          ))}
        </div>
      </CaseStudySection>
      <CaseStudySection index={6} id="results-learnings" title="Results & Learnings">
        <div className="grid gap-4 md:grid-cols-3">
          <ContentCard>
            <h3 className="font-mono text-sm text-primary">Outcomes</h3>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              Demonstrates structured ITSM execution, controlled agentic flexibility and human
              oversight without inventing metrics.
            </p>
          </ContentCard>
          <ContentCard>
            <h3 className="font-mono text-sm text-primary">Learnings</h3>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              Reliable agent systems require clear state, tool boundaries, validation and fallback
              paths.
            </p>
          </ContentCard>
          <ContentCard>
            <h3 className="font-mono text-sm text-primary">Limitations</h3>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              The deployed intern context remains proprietary; broader production claims are
              intentionally omitted.
            </p>
          </ContentCard>
        </div>
      </CaseStudySection>
    </CaseStudyLayout>
  );
}
