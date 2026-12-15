import { useState } from "react";
import {
  CaseStudyLayout,
  CaseStudySection,
  ContentCard,
  FeatureGrid,
} from "@/components/portfolio/CaseStudyLayout";
import { characterErrorRate, editDistance, wordErrorRate } from "@/lib/edit-distance";
import { handwrittenOcrCaseStudy, projects } from "@/data/portfolio";

function CerWerCalculator() {
  const [reference, setReference] = useState("HELLO WORLD");
  const [prediction, setPrediction] = useState("HELLO W0RLD");
  const cer = characterErrorRate(reference, prediction);
  const wer = wordErrorRate(reference, prediction);
  const characterDistance = editDistance([...reference], [...prediction]);
  const referenceWords = reference.trim() ? reference.trim().split(/\s+/) : [];
  const predictionWords = prediction.trim() ? prediction.trim().split(/\s+/) : [];
  return (
    <ContentCard className="border-primary/30">
      <details>
        <summary className="cursor-pointer font-mono text-sm font-semibold text-primary">
          Try the CER / WER calculator
        </summary>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <label className="text-sm text-muted-foreground">
            Reference text
            <textarea
              value={reference}
              onChange={(event) => setReference(event.target.value)}
              className="mt-2 min-h-24 w-full rounded border border-border bg-background p-3 font-mono text-foreground"
            />
          </label>
          <label className="text-sm text-muted-foreground">
            Predicted text
            <textarea
              value={prediction}
              onChange={(event) => setPrediction(event.target.value)}
              className="mt-2 min-h-24 w-full rounded border border-border bg-background p-3 font-mono text-foreground"
            />
          </label>
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-4">
          {[
            ["Character distance", characterDistance],
            ["Word distance", editDistance(referenceWords, predictionWords)],
            ["CER", `${cer.toFixed(2)}%`],
            ["WER", `${wer.toFixed(2)}%`],
          ].map(([label, value]) => (
            <div key={String(label)} className="rounded border border-border p-3">
              <p className="text-xs text-muted-foreground">{label}</p>
              <p className="mt-1 font-mono text-xl text-primary">{value}</p>
            </div>
          ))}
        </div>
      </details>
    </ContentCard>
  );
}

export function HandwrittenOcrCaseStudy() {
  const project = projects.find((item) => item.slug === "handwritten-ocr");
  if (!project) return null;
  return (
    <CaseStudyLayout
      project={project}
      summary={{
        problem:
          "Handwritten documents need reliable character recognition without relying on language-model-based OCR.",
        solution:
          "The system combines EMNIST preparation, OpenCV preprocessing and segmentation, HOG features and SVM classification.",
        contribution:
          "I worked on dataset preparation, preprocessing, segmentation, HOG feature extraction and SVM training and evaluation.",
        outcome:
          "The project demonstrates a classical machine-learning recognition pipeline and provides CER/WER evaluation.",
      }}
    >
      <CaseStudySection index={1} id="overview-problem" title="Overview & Problem">
        <ContentCard>
          <div className="space-y-4 leading-7 text-muted-foreground">
            <p>{handwrittenOcrCaseStudy.overview[0]}</p>
            <p>
              Variations in handwriting and character shapes make recognition difficult. The project
              evaluates a classical computer-vision approach using HOG features and an SVM rather
              than modern neural OCR.
            </p>
          </div>
        </ContentCard>
      </CaseStudySection>
      <CaseStudySection index={2} id="my-contribution" title="My Contribution">
        <ul className="grid gap-3 sm:grid-cols-2">
          {[
            "Prepared the EMNIST dataset for training and evaluation.",
            "Implemented image preprocessing and contour-based character segmentation.",
            "Extracted HOG feature vectors.",
            "Configured and trained an SVM classifier.",
            "Evaluated recognition with character and word error metrics.",
            "Serialized the trained model for inference.",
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
              title: "Handwritten Character Recognition",
              description:
                "Classifies isolated handwritten characters from document images using a trained SVM.",
            },
            {
              title: "Preprocessing & Segmentation",
              description:
                "Uses thresholding and contours to prepare and isolate character regions.",
            },
            {
              title: "HOG Feature Extraction",
              description:
                "Transforms image regions into gradient-based feature vectors for classification.",
            },
            {
              title: "SVM Classification",
              description: "Uses a trained RBF-kernel SVM to recognize EMNIST character classes.",
            },
            {
              title: "CER and WER Evaluation",
              description:
                "Measures character- and word-level recognition errors using edit distance.",
            },
          ]}
        />
      </CaseStudySection>
      <CaseStudySection index={4} id="architecture-workflow" title="Architecture & Workflow">
        <ContentCard className="bg-background/45">
          <h3 className="font-mono text-sm font-semibold text-foreground">Recognition pipeline</h3>
          <ol className="mt-4 grid gap-3 sm:grid-cols-2">
            {[
              "EMNIST dataset",
              "Image preprocessing",
              "Character segmentation",
              "HOG feature extraction",
              "SVM classification",
              "Character recognition",
              "CER / WER evaluation",
            ].map((item, index) => (
              <li key={item} className="text-sm leading-6 text-muted-foreground">
                <span className="mr-2 font-mono text-primary">{index + 1}.</span>
                {item}
              </li>
            ))}
          </ol>
        </ContentCard>
        <div className="mt-5">
          <CerWerCalculator />
        </div>
      </CaseStudySection>
      <CaseStudySection index={5} id="challenges-solutions" title="Challenges & Solutions">
        <div className="grid gap-4">
          {handwrittenOcrCaseStudy.challenges.slice(0, 3).map((challenge) => (
            <ContentCard key={challenge.title}>
              <h3 className="font-mono text-sm font-semibold text-foreground">
                Challenge: {challenge.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                Solution: {challenge.solution[0] ?? challenge.solution}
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
              The pipeline demonstrates dataset preparation, preprocessing, feature extraction and
              SVM inference.
            </p>
          </ContentCard>
          <ContentCard>
            <h3 className="font-mono text-sm text-primary">Learnings</h3>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              Recognition quality depends strongly on segmentation, dataset balance and image
              preprocessing.
            </p>
          </ContentCard>
          <ContentCard>
            <h3 className="font-mono text-sm text-primary">Limitations</h3>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              CER uses character-level edit distance; WER uses word-level edit distance over token
              arrays.
            </p>
          </ContentCard>
        </div>
      </CaseStudySection>
    </CaseStudyLayout>
  );
}
