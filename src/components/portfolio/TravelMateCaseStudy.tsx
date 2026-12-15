import {
  CaseStudyLayout,
  CaseStudySection,
  ContentCard,
  FeatureGrid,
} from "@/components/portfolio/CaseStudyLayout";
import { projects, travelmateCaseStudy } from "@/data/portfolio";

export function TravelMateCaseStudy() {
  const project = projects.find((item) => item.slug === "travelmate-ai");
  if (!project) return null;
  return (
    <CaseStudyLayout
      project={project}
      summary={{
        problem:
          "Travel planning requires combining destinations, activities, accommodation, transportation and budget constraints from multiple sources.",
        solution:
          "A conceptual multi-agent workflow decomposes the request and coordinates specialized agents toward a single itinerary.",
        contribution:
          "I designed the task decomposition, specialized agent responsibilities, shared context and response consolidation approach.",
        outcome:
          "The project demonstrates multi-agent coordination and structured planning concepts; live booking and travel integrations are not verified.",
      }}
    >
      <CaseStudySection index={1} id="overview-problem" title="Overview & Problem">
        <ContentCard>
          <div className="space-y-4 leading-7 text-muted-foreground">
            <p>
              TravelMate AI is a multi-agent travel planning assistant that explores how specialized
              AI agents can simplify complex planning requests.
            </p>
            <p>
              The project focuses on requirement extraction, task decomposition and a coherent
              itinerary. This architecture is conceptual where implementation details cannot be
              verified; it does not claim live flight, hotel or weather integrations.
            </p>
          </div>
        </ContentCard>
      </CaseStudySection>
      <CaseStudySection index={2} id="my-contribution" title="My Contribution">
        <ul className="grid gap-3 sm:grid-cols-2">
          {[
            "Designed the multi-agent workflow.",
            "Decomposed travel requests into planning tasks.",
            "Defined specialized agent responsibilities.",
            "Designed shared-context coordination.",
            "Structured travel recommendations and itinerary output.",
            "Defined a response-consolidation stage.",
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
              title: "Multi-Agent Collaboration",
              description:
                "Coordinates agents with distinct destination, accommodation, transportation and budget responsibilities.",
            },
            {
              title: "Intelligent Task Decomposition",
              description: "Splits a complex travel request into manageable planning tasks.",
            },
            {
              title: "Personalized Recommendations",
              description:
                "Uses destination, duration, preferences and budget as planning constraints.",
            },
            {
              title: "Budget-Aware Planning",
              description: "Considers estimated expenses while preparing an itinerary.",
            },
            {
              title: "Structured Itinerary",
              description:
                "Consolidates agent recommendations into an organized day-wise travel plan.",
            },
          ]}
        />
      </CaseStudySection>
      <CaseStudySection index={4} id="architecture-workflow" title="Architecture & Workflow">
        <ContentCard className="bg-background/45">
          <p className="text-xs font-mono uppercase tracking-wider text-primary">
            Conceptual architecture
          </p>
          <ol className="mt-4 grid gap-3 sm:grid-cols-2">
            {[
              "Travel request",
              "Requirement extraction",
              "Task decomposition",
              "Destination and planning agents",
              "Shared context",
              "Response consolidation",
              "Travel itinerary",
            ].map((item, index) => (
              <li key={item} className="text-sm leading-6 text-muted-foreground">
                <span className="mr-2 font-mono text-primary">{index + 1}.</span>
                {item}
              </li>
            ))}
          </ol>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {travelmateCaseStudy.agents.map((agent) => (
              <div key={agent.title} className="rounded-lg border border-border p-4">
                <h3 className="font-mono text-sm font-semibold text-foreground">{agent.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{agent.description}</p>
              </div>
            ))}
          </div>
        </ContentCard>
      </CaseStudySection>
      <CaseStudySection index={5} id="challenges-solutions" title="Challenges & Solutions">
        <div className="grid gap-4">
          {travelmateCaseStudy.challenges.slice(0, 3).map((challenge) => (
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
            <h3 className="font-mono text-sm text-primary">Outcomes</h3>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              Demonstrates multi-agent coordination, workflow orchestration and structured planning.
            </p>
          </ContentCard>
          <ContentCard>
            <h3 className="font-mono text-sm text-primary">Learnings</h3>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              Clear agent responsibilities, shared context and a consolidation stage are important
              for coherent collaborative systems.
            </p>
          </ContentCard>
          <ContentCard>
            <h3 className="font-mono text-sm text-primary">Limitations</h3>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              The sample is illustrative, not verified live travel data. Live booking integrations
              are not claimed.
            </p>
          </ContentCard>
        </div>
      </CaseStudySection>
    </CaseStudyLayout>
  );
}
