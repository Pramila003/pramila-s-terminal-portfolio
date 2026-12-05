import { createFileRoute } from "@tanstack/react-router";
import { ItsmCaseStudy } from "@/components/portfolio/ItsmCaseStudy";

export const Route = createFileRoute("/case-study/itsm-desk-agent")({
  head: () => ({
    meta: [
      { title: "ITSM Desk Agent Case Study — Pramila Yamgar" },
      { name: "description", content: "Technical case study of an AI-powered IT Service Management assistant using deterministic workflows, semantic retrieval and agentic fallback." },
      { property: "og:title", content: "ITSM Desk Agent — AI-Powered IT Service Management Assistant" },
      { property: "og:description", content: "Explore the hybrid AI architecture, structured service creation workflow, engineering challenges and design decisions behind ITSM Desk Agent." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ItsmCaseStudy,
});
