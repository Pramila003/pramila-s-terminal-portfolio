import { createFileRoute } from "@tanstack/react-router";
import { TravelMateCaseStudy } from "@/components/portfolio/TravelMateCaseStudy";

export const Route = createFileRoute("/projects/travelmate-ai")({
  head: () => ({
    meta: [
      { title: "TravelMate AI — Pramila Yamgar" },
      { name: "description", content: "TravelMate AI, a conceptual multi-agent travel planning assistant by Pramila Yamgar." },
      { property: "og:title", content: "TravelMate AI — Multi-Agent Travel Planning Assistant" },
      { property: "og:description", content: "Explore the conceptual multi-agent architecture, workflow and design decisions behind TravelMate AI." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TravelMateCaseStudy,
});
