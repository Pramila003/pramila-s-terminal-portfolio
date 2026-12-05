import { describe, expect, it } from "vitest";
import { education } from "@/data/portfolio";

describe("Completed engineering education", () => {
  it("records graduation in 2026", () => {
    expect(education.graduation).toBe(2026);
  });
});