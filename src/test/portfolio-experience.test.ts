import { describe, expect, it } from "vitest";
import { experience, projects } from "@/data/portfolio";

describe("Professional Experience content", () => {
  it("uses the confirmed current internship details", () => {
    expect(experience.current).toMatchObject({
      role: "AI Development Intern",
      company: "Meltx Software Solutions Private Limited",
      dates: "27 July 2026 – Present",
      location: "Pune, Maharashtra, India",
      employmentType: "Internship",
      status: "Current",
      project: "ITSM Desk Agent",
    });
  });

  it("uses the confirmed training details", () => {
    expect(experience.training).toMatchObject({
      title: "Software Development Training Program",
      org: "Zensar ESD Program",
      project: "SkillBoosters",
      dates: "January 2025 – February 2025",
      location: "Pune, Maharashtra, India",
      type: "Training Program",
    });
  });

  it("preserves all seven internship responsibilities", () => {
    expect(experience.current.points).toEqual([
      "Developing intelligent AI agents for IT service management operations.",
      "Designing deterministic, suggestive and agentic workflows.",
      "Integrating MongoDB MCP and external backend APIs.",
      "Implementing semantic search using Qdrant and OpenAI embeddings.",
      "Developing human-in-the-loop confirmation and workflow interruption mechanisms.",
      "Working on conversation persistence, multilingual interaction and reliable tool execution.",
      "Designing structured service creation workflows with fallback mechanisms.",
    ]);
  });

  it("uses only the four supplied training responsibilities", () => {
    expect(experience.training.points).toEqual([
      "Participated in an employability skill development program focused on software development.",
      "Contributed to the development of an online learning and course publishing platform called SkillBoosters.",
      "Collaborated with team members on application development.",
      "Applied programming and software engineering fundamentals to practical projects.",
    ]);
  });

  it("preserves the eight internship technology tags", () => {
    expect(projects.find((project) => project.slug === "itsm-desk-agent")?.tech).toEqual([
      "Python",
      "FastAPI",
      "LangChain",
      "LangGraph",
      "MongoDB",
      "MCP",
      "Qdrant",
      "OpenAI",
    ]);
  });
});
