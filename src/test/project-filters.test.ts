import { describe, expect, it } from "vitest";
import { filterProjects, projects } from "@/data/portfolio";

describe("project category filters", () => {
  it("shows all seven projects exactly once in the All filter", () => {
    const all = filterProjects(projects, "All");
    expect(all).toHaveLength(7);
    expect(new Set(all.map((project) => project.slug)).size).toBe(7);
  });

  it("supports projects in multiple categories", () => {
    expect(filterProjects(projects, "Professional").map((project) => project.slug)).toEqual([
      "itsm-desk-agent",
      "road-object-detection",
      "handwritten-ocr",
    ]);
    expect(filterProjects(projects, "Machine Learning").map((project) => project.slug)).toEqual([
      "road-object-detection",
      "handwritten-ocr",
    ]);
    expect(filterProjects(projects, "Personal").map((project) => project.slug)).toEqual(["linkpilot-ai", "travelmate-ai"]);
  });

  it("keeps Smart Exam Evaluator in the Academic filter", () => {
    const smartExam = projects.find((project) => project.slug === "smart-exam-evaluator");
    const handwritten = projects.find((project) => project.slug === "handwritten-ocr");
    expect(smartExam?.category).toBe("Academic Project");
    expect(smartExam?.filters).toEqual(["Academic"]);
    expect(handwritten?.category).toBe("Professional Internship Project");
    expect(handwritten?.filters).toEqual(["Professional", "Machine Learning"]);
    expect(filterProjects(projects, "Academic").map((project) => project.slug)).toEqual(["smart-exam-evaluator", "rakshanet"]);
  });
});
