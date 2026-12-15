import {
  CaseStudyLayout,
  CaseStudySection,
  ContentCard,
  FeatureGrid,
} from "@/components/portfolio/CaseStudyLayout";
import { projects, rakshanetCaseStudy } from "@/data/portfolio";

export function RakshaNetCaseStudy() {
  const project = projects.find((item) => item.slug === "rakshanet");
  if (!project) return null;
  return (
    <CaseStudyLayout
      project={project}
      summary={{
        problem:
          "Women's safety support may require emergency communication, trusted contacts and safety resources to be accessible from one application.",
        solution:
          "A JavaFX desktop application combines safety modules, Firebase authentication and cloud data with Twilio SMS communication.",
        contribution:
          "I contributed to JavaFX application development, emergency workflows, Firebase integration, Twilio SMS integration and safety-related modules.",
        outcome:
          "The project demonstrates desktop, cloud and external-API integration for safety-focused software; it does not guarantee emergency delivery or response.",
      }}
    >
      <CaseStudySection index={1} id="overview-problem" title="Overview & Problem">
        <ContentCard>
          <div className="space-y-4 leading-7 text-muted-foreground">
            <p>
              {rakshanetCaseStudy.overview[0]} {rakshanetCaseStudy.overview[1]}
            </p>
            <p>
              RakshaNet centralizes emergency SOS assistance, trusted-contact communication, safety
              resources and accessibility-oriented modules in a JavaFX desktop application.
            </p>
          </div>
        </ContentCard>
      </CaseStudySection>
      <CaseStudySection index={2} id="my-contribution" title="My Contribution">
        <ul className="grid gap-3 sm:grid-cols-2">
          {[
            "Developed JavaFX application modules and navigation.",
            "Implemented emergency SOS-related workflows.",
            "Integrated Firebase Authentication.",
            "Worked with Cloud Firestore REST operations.",
            "Integrated Twilio SMS communication.",
            "Contributed to trusted-contact and safety-resource modules.",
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
              title: "Emergency SOS Assistance",
              description:
                "Provides a controlled interface for preparing SMS communication to trusted contacts.",
            },
            {
              title: "Trusted Contacts & Location Sharing",
              description:
                "Supports contact management and relevant location-sharing functionality where implemented.",
            },
            {
              title: "Fake Calls & Recording",
              description:
                "Includes desktop modules for fake-call simulation and user-initiated recording.",
            },
            {
              title: "Firebase Authentication & Cloud",
              description:
                "Uses Firebase Authentication and Firestore REST operations for supported account and data workflows.",
            },
            {
              title: "Safety Awareness Resources",
              description: "Provides helpline, self-defense and educational safety information.",
            },
          ]}
        />
      </CaseStudySection>
      <CaseStudySection index={4} id="architecture-workflow" title="Architecture & Workflow">
        <ContentCard className="bg-background/45">
          <h3 className="font-mono text-sm font-semibold text-foreground">
            Application architecture
          </h3>
          <ol className="mt-4 grid gap-3 sm:grid-cols-2">
            {[
              "JavaFX application",
              "User authentication",
              "Safety modules",
              "Firebase integration",
              "Trusted-contact data",
              "Emergency communication through Twilio",
            ].map((item, index) => (
              <li key={item} className="text-sm leading-6 text-muted-foreground">
                <span className="mr-2 font-mono text-primary">{index + 1}.</span>
                {item}
              </li>
            ))}
          </ol>
          <p className="mt-5 text-sm leading-6 text-muted-foreground">
            For SOS, the application identifies required details, obtains trusted contacts and sends
            a Twilio SMS request. Network availability and external service configuration affect the
            workflow, and successful delivery or emergency response is not guaranteed.
          </p>
        </ContentCard>
      </CaseStudySection>
      <CaseStudySection index={5} id="challenges-solutions" title="Challenges & Solutions">
        <div className="grid gap-4">
          {rakshanetCaseStudy.challenges.slice(0, 3).map((challenge) => (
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
              Demonstrates JavaFX development, external API integration, cloud services and
              safety-oriented application design.
            </p>
          </ContentCard>
          <ContentCard>
            <h3 className="font-mono text-sm text-primary">Learnings</h3>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              Safety applications require careful handling of sensitive data, service availability
              and clear communication of limitations.
            </p>
          </ContentCard>
          <ContentCard>
            <h3 className="font-mono text-sm text-primary">Limitations</h3>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              SMS delivery depends on connectivity and configuration; the application is not a
              replacement for official emergency services.
            </p>
          </ContentCard>
        </div>
      </CaseStudySection>
    </CaseStudyLayout>
  );
}
