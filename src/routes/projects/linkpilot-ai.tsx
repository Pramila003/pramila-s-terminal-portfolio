import { createFileRoute } from "@tanstack/react-router";
import { LinkPilotCaseStudy } from "@/components/portfolio/LinkPilotCaseStudy";

export const Route = createFileRoute("/projects/linkpilot-ai")({
  head: () => ({
    meta: [
      { title: "LinkPilot AI — Pramila Yamgar" },
      { name: "description", content: "LinkPilot AI, an independent personal LinkedIn automation assistant under active development." },
      { property: "og:title", content: "LinkPilot AI — Personal LinkedIn Automation Assistant" },
      { property: "og:description", content: "Explore the proposed architecture, workflows and engineering decisions behind LinkPilot AI." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LinkPilotCaseStudy,
});
