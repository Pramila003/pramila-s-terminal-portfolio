import { createFileRoute } from "@tanstack/react-router";
import { HandwrittenOcrCaseStudy } from "@/components/portfolio/HandwrittenOcrCaseStudy";

export const Route = createFileRoute("/projects/handwritten-ocr")({
  head: () => ({
    meta: [
      { title: "Handwritten OCR Using HOG + SVM — Pramila Yamgar" },
      { name: "description", content: "A classical machine learning handwritten character recognition project using HOG features and SVM." },
      { property: "og:title", content: "Handwritten OCR Using HOG + SVM" },
      { property: "og:description", content: "Explore the preprocessing, HOG feature extraction, SVM classification and CER/WER evaluation pipeline." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HandwrittenOcrCaseStudy,
});
