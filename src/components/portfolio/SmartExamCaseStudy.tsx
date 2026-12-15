import { useState } from "react";
import {
  CaseStudyLayout,
  CaseStudySection,
  ContentCard,
  FeatureGrid,
} from "@/components/portfolio/CaseStudyLayout";
import { projects, smartExamCaseStudy } from "@/data/portfolio";

function HybridSimulator() {
  const [keyword, setKeyword] = useState(80);
  const [similarity, setSimilarity] = useState(75);
  const [maximum, setMaximum] = useState(10);
  const percentage = keyword * 0.4 + similarity * 0.6;
  const marks = (percentage / 100) * maximum;
  return (
    <ContentCard className="border-primary/30">
      <details>
        <summary className="cursor-pointer font-mono text-sm font-semibold text-primary">
          Try the hybrid scoring simulator
        </summary>
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          <label className="text-sm text-muted-foreground">
            Keyword score ({keyword}%)
            <input
              type="range"
              min="0"
              max="100"
              value={keyword}
              onChange={(event) => setKeyword(Number(event.target.value))}
              className="mt-2 w-full accent-primary"
            />
          </label>
          <label className="text-sm text-muted-foreground">
            Similarity score ({similarity}%)
            <input
              type="range"
              min="0"
              max="100"
              value={similarity}
              onChange={(event) => setSimilarity(Number(event.target.value))}
              className="mt-2 w-full accent-primary"
            />
          </label>
          <label className="text-sm text-muted-foreground">
            Maximum marks
            <select
              value={maximum}
              onChange={(event) => setMaximum(Number(event.target.value))}
              className="mt-2 block min-h-11 w-full rounded border border-border bg-background px-3"
            >
              {[5, 10, 15, 20].map((value) => (
                <option key={value}>{value}</option>
              ))}
            </select>
          </label>
        </div>
        <div className="mt-5 rounded border border-primary/30 bg-primary/5 p-4 font-mono text-sm text-primary">
          Final Score = (0.4 × Keyword Score) + (0.6 × Text Similarity Score)
          <br />
          Calculated marks: {marks.toFixed(1)} / {maximum}
        </div>
        <p className="mt-3 text-xs text-muted-foreground">
          The similarity score is lexical text similarity, not advanced semantic understanding.
        </p>
      </details>
    </ContentCard>
  );
}

export function SmartExamCaseStudy() {
  const project = projects.find((item) => item.slug === "smart-exam-evaluator");
  if (!project) return null;
  return (
    <CaseStudyLayout
      project={project}
      summary={{
        problem:
          "Manual answer-sheet evaluation is repetitive and difficult to manage consistently across many examinations.",
        solution:
          "A Django system combines OCR text extraction, text processing, keyword matching and textual similarity for preliminary marks.",
        contribution:
          "I worked on examination workflows, OCR document processing, hybrid scoring, result generation and teacher review controls.",
        outcome:
          "The project demonstrates automated evaluation with teacher-controlled final marks; it does not claim semantic or guaranteed OCR accuracy.",
      }}
    >
      <CaseStudySection index={1} id="overview-problem" title="Overview & Problem">
        <ContentCard>
          <div className="space-y-4 leading-7 text-muted-foreground">
            <p>
              {smartExamCaseStudy.overview[0]} {smartExamCaseStudy.overview[1]}
            </p>
            <p>
              The system reduces repetitive evaluation using OCR and NLP while retaining teacher
              review and manual override.
            </p>
          </div>
        </ContentCard>
      </CaseStudySection>
      <CaseStudySection index={2} id="my-contribution" title="My Contribution">
        <ul className="grid gap-3 sm:grid-cols-2">
          {[
            "Implemented examination management workflows.",
            "Worked on OCR-based document processing.",
            "Integrated keyword matching and text-similarity evaluation.",
            "Implemented hybrid score calculation.",
            "Developed result-generation flows.",
            "Added teacher review and marks override controls.",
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
              title: "Teacher & Student Modules",
              description:
                "Separates examination management and submission workflows for teachers and students.",
            },
            {
              title: "OCR Text Extraction",
              description:
                "Uses Tesseract OCR and image preprocessing to extract text from uploaded answer sheets.",
            },
            {
              title: "Hybrid Answer Scoring",
              description:
                "Combines keyword matching and lexical text similarity for an initial score.",
            },
            {
              title: "Automated Result Generation",
              description:
                "Calculates and stores question-wise marks through the Django application.",
            },
            {
              title: "Teacher-Controlled Assessment",
              description: "Allows teachers to review and override automatically generated marks.",
            },
          ]}
        />
      </CaseStudySection>
      <CaseStudySection index={4} id="architecture-workflow" title="Architecture & Workflow">
        <ContentCard className="bg-background/45">
          <h3 className="font-mono text-sm font-semibold text-foreground">Evaluation pipeline</h3>
          <ol className="mt-4 grid gap-3 sm:grid-cols-2">
            {[
              "Answer sheet upload",
              "Image preprocessing",
              "OCR text extraction",
              "Text processing",
              "Hybrid evaluation",
              "Marks calculation",
              "Teacher review",
              "Final result",
            ].map((item, index) => (
              <li key={item} className="text-sm leading-6 text-muted-foreground">
                <span className="mr-2 font-mono text-primary">{index + 1}.</span>
                {item}
              </li>
            ))}
          </ol>
          <p className="mt-5 text-sm leading-6 text-muted-foreground">
            The system uses Django, Tesseract OCR, OpenCV, NLTK and Python difflib-style lexical
            similarity. Database models are conceptual unless directly verified.
          </p>
        </ContentCard>
        <div className="mt-5">
          <HybridSimulator />
        </div>
      </CaseStudySection>
      <CaseStudySection index={5} id="challenges-solutions" title="Challenges & Solutions">
        <div className="grid gap-4">
          {smartExamCaseStudy.challenges.slice(0, 3).map((challenge) => (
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
              Demonstrates OCR integration, hybrid scoring and teacher-controlled automated
              evaluation.
            </p>
          </ContentCard>
          <ContentCard>
            <h3 className="font-mono text-sm text-primary">Learnings</h3>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              Human oversight is essential where OCR and lexical similarity can misinterpret
              subjective answers.
            </p>
          </ContentCard>
          <ContentCard>
            <h3 className="font-mono text-sm text-primary">Limitations</h3>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              OCR quality and handwritten recognition vary; the system is not presented as
              semantically understanding answers.
            </p>
          </ContentCard>
        </div>
      </CaseStudySection>
    </CaseStudyLayout>
  );
}
