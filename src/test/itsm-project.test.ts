import { describe, expect, it } from "vitest";
import { caseStudySections, itsmCaseStudy, projects } from "@/data/portfolio";

const project = projects.find((item) => item.slug === "itsm-desk-agent");

describe("ITSM Desk Agent project rules", () => {
  it("keeps the professional project ongoing and exposes no source repository", () => {
    expect(project?.category).toBe("Professional Internship Project");
    expect(project?.status).toBe("Ongoing");
    expect(project?.github).toBeUndefined();
  });

  it("provides exactly six featured-card highlights", () => {
    expect(project?.features).toHaveLength(6);
  });

  it("uses the requested featured stack order without changing the experience tags", () => {
    expect(project?.featuredTech).toEqual(["Python", "FastAPI", "LangGraph", "Qdrant", "MongoDB"]);
    expect(project?.tech).toEqual([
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

  it("provides six unique standardized case-study navigation targets", () => {
    expect(caseStudySections).toHaveLength(6);
    expect(new Set(caseStudySections.map((section) => section.id)).size).toBe(6);
    expect(caseStudySections.map((section) => section.title)).toEqual([
      "Overview & Problem",
      "My Contribution",
      "Key Features",
      "Architecture & Workflow",
      "Challenges & Solutions",
      "Results & Learnings",
    ]);
  });

  it("provides eight core features and six technical challenges", () => {
    expect(itsmCaseStudy.features).toHaveLength(8);
    expect(itsmCaseStudy.challenges).toHaveLength(6);
  });

  it("uses LangGraph custom tools rather than MCP in the architecture", () => {
    expect(itsmCaseStudy.architecture.tools[0]).toEqual({
      name: "Custom Tools",
      subtitle: "LangGraph Tool Execution",
    });
    expect(JSON.stringify(itsmCaseStudy.architecture)).not.toContain("MCP");
  });

  it("requires validation and human confirmation on both workflow paths", () => {
    expect(itsmCaseStudy.workflow.primary).toContain("Collect and validate mandatory fields.");
    expect(itsmCaseStudy.workflow.fallback).toContain(
      "Collect or reuse relevant available information.",
    );
    expect(itsmCaseStudy.workflow.caption).toContain("alternative agentic execution path");
  });
});
