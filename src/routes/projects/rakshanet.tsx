import { createFileRoute } from "@tanstack/react-router";
import { RakshaNetCaseStudy } from "@/components/portfolio/RakshaNetCaseStudy";

export const Route = createFileRoute("/projects/rakshanet")({
  head: () => ({
    meta: [
      { title: "RakshaNet — Pramila Yamgar" },
      { name: "description", content: "RakshaNet, a JavaFX women's safety and emergency assistance application by Pramila Yamgar." },
      { property: "og:title", content: "RakshaNet — Women's Safety and Emergency Assistance Application" },
      { property: "og:description", content: "Explore RakshaNet's conceptual desktop architecture, safety modules and external service integrations." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: RakshaNetCaseStudy,
});
