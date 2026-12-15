import { describe, expect, it } from "vitest";
import { characterErrorRate, editDistance, wordErrorRate } from "@/lib/edit-distance";

describe("edit-distance metrics", () => {
  it("calculates character edit distance", () => {
    expect(editDistance(["k", "i", "t", "t", "e", "n"], ["s", "i", "t", "t", "i", "n", "g"])).toBe(
      3,
    );
  });

  it("uses word-level edit distance for WER", () => {
    expect(wordErrorRate("hello world", "hello brave world")).toBe(50);
  });

  it("calculates empty-reference rates without division by zero", () => {
    expect(characterErrorRate("", "text")).toBe(0);
    expect(wordErrorRate("", "text")).toBe(0);
  });
});
