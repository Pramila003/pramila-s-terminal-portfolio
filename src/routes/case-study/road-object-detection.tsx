import { createFileRoute } from "@tanstack/react-router";
import { RoadObjectDetectionCaseStudy } from "@/components/portfolio/RoadObjectDetectionCaseStudy";

export const Route = createFileRoute("/case-study/road-object-detection")({
  head: () => ({
    meta: [
      { title: "AI-Powered Road Monitoring & Object Detection — Pramila Yamgar" },
      { name: "description", content: "Professional internship case study covering custom dataset engineering and YOLO model comparison for road object detection." },
      { property: "og:title", content: "AI-Powered Road Monitoring & Object Detection" },
      { property: "og:description", content: "Explore custom dataset preparation, negative sample engineering, YOLO fine-tuning and comparative evaluation." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: RoadObjectDetectionCaseStudy,
});
