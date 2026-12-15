import {
  CaseStudyLayout,
  CaseStudySection,
  ContentCard,
  FeatureGrid,
} from "@/components/portfolio/CaseStudyLayout";
import { projects, roadObjectDetectionCaseStudy } from "@/data/portfolio";

export function RoadObjectDetectionCaseStudy() {
  const project = projects.find((item) => item.slug === "road-object-detection");
  if (!project) return null;
  return (
    <CaseStudyLayout
      project={project}
      summary={{
        problem:
          "Road environments can contain potholes, garbage and safety-critical objects that need consistent visual detection.",
        solution:
          "A custom dataset and fine-tuned YOLO models support detection of hazards and selected road objects.",
        contribution:
          "I prepared and annotated the dataset, improved quality, integrated negative samples and compared fine-tuned YOLO models.",
        outcome:
          "YOLO11 was selected based on observed comparative detection results; no fabricated benchmark metrics are presented.",
      }}
    >
      <CaseStudySection index={1} id="overview-problem" title="Overview & Problem">
        <ContentCard>
          <div className="space-y-4 leading-7 text-muted-foreground">
            <p>{roadObjectDetectionCaseStudy.overview[0]}</p>
            <p>
              The project focuses on custom dataset engineering, iterative fine-tuning, duplicate
              management and false-positive analysis for practical road monitoring.
            </p>
          </div>
        </ContentCard>
      </CaseStudySection>
      <CaseStudySection index={2} id="my-contribution" title="My Contribution">
        <ul className="grid gap-3 sm:grid-cols-2">
          {[
            "Collected and prepared road-environment images.",
            "Annotated pothole, garbage, vehicle and pedestrian classes.",
            "Removed or managed duplicate and near-duplicate images.",
            "Integrated negative samples to reduce false positives.",
            "Fine-tuned and compared YOLOv8, YOLO11 and YOLO26.",
            "Selected YOLO11 based on observed detection results.",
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
              title: "Road Object Detection",
              description: "Detects potholes, garbage, vehicles and pedestrians in road imagery.",
            },
            {
              title: "Custom Dataset Engineering",
              description:
                "Uses project-specific image collection and annotation for relevant road conditions.",
            },
            {
              title: "Dataset Quality Management",
              description:
                "Identifies duplicate and low-quality samples that can distort training.",
            },
            {
              title: "Negative Sample Engineering",
              description:
                "Adds background and non-target images to reduce false-positive detections.",
            },
            {
              title: "YOLO Model Comparison",
              description:
                "Compares YOLOv8, YOLO11 and YOLO26 and uses observed output quality for selection.",
            },
          ]}
        />
      </CaseStudySection>
      <CaseStudySection index={4} id="architecture-workflow" title="Architecture & Workflow">
        <ContentCard className="bg-background/45">
          <h3 className="font-mono text-sm font-semibold text-foreground">
            Dataset and model pipeline
          </h3>
          <ol className="mt-4 grid gap-3 sm:grid-cols-2">
            {[
              "Image collection",
              "Bounding-box annotation",
              "Dataset cleaning",
              "Positive and negative samples",
              "Model fine-tuning",
              "Evaluation",
              "Object detection",
            ].map((item, index) => (
              <li key={item} className="text-sm leading-6 text-muted-foreground">
                <span className="mr-2 font-mono text-primary">{index + 1}.</span>
                {item}
              </li>
            ))}
          </ol>
          <p className="mt-5 text-sm leading-6 text-muted-foreground">
            YOLOv8, YOLO11 and YOLO26 were evaluated iteratively. YOLO11 was selected based on the
            observed detection results; numerical benchmarks are not inferred or invented.
          </p>
        </ContentCard>
      </CaseStudySection>
      <CaseStudySection index={5} id="challenges-solutions" title="Challenges & Solutions">
        <div className="grid gap-4">
          {roadObjectDetectionCaseStudy.challenges.slice(0, 3).map((challenge) => (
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
              The project demonstrates custom dataset preparation and comparative fine-tuned model
              evaluation.
            </p>
          </ContentCard>
          <ContentCard>
            <h3 className="font-mono text-sm text-primary">Learnings</h3>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              Dataset quality and negative samples can materially affect false-positive behavior and
              model selection.
            </p>
          </ContentCard>
          <ContentCard>
            <h3 className="font-mono text-sm text-primary">Limitations</h3>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              No mAP, precision, recall, inference or accuracy metrics are presented unless
              separately verified.
            </p>
          </ContentCard>
        </div>
      </CaseStudySection>
    </CaseStudyLayout>
  );
}
