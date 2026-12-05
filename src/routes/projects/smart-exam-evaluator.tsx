import { createFileRoute } from "@tanstack/react-router";
import { SmartExamCaseStudy } from "@/components/portfolio/SmartExamCaseStudy";

export const Route = createFileRoute("/projects/smart-exam-evaluator")({
  head: () => ({
    meta: [
      { title: "Smart Exam Evaluator — Pramila Yamgar" },
      { name: "description", content: "Smart Exam Evaluator, an OCR and NLP-based examination evaluation project by Pramila Yamgar." },
      { property: "og:title", content: "Smart Exam Evaluator — OCR and NLP" },
      { property: "og:description", content: "Explore the document processing pipeline, hybrid answer scoring and teacher-controlled assessment design." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SmartExamCaseStudy,
});
