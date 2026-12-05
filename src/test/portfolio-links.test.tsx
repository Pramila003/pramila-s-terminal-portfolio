import { render, screen, cleanup } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { profile } from "@/data/portfolio";
import { LinkButton } from "@/components/portfolio/Terminal";

afterEach(cleanup);

describe("Owner-provided portfolio links", () => {
  it("uses the verified GitHub profile", () => {
    expect(profile.github).toBe("https://github.com/Pramila003");
  });
  it("keeps LinkedIn disabled until a valid URL is provided", () => {
    expect(profile.linkedin).toBe("");
    render(<LinkButton href={profile.linkedin}>LinkedIn</LinkButton>);
    expect(screen.getByRole("button", { name: "LinkedIn" })).toBeDisabled();
  });
  it("keeps resume downloads disabled until a valid URL is provided", () => {
    expect(profile.resume).toBe("");
    render(<LinkButton href={profile.resume} download>Download Resume</LinkButton>);
    expect(screen.getByRole("button", { name: "Download Resume" })).toBeDisabled();
  });
});