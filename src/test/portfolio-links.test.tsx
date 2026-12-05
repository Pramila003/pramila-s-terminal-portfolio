import { render, screen, cleanup } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { profile } from "@/data/portfolio";
import { LinkButton } from "@/components/portfolio/Terminal";
import { readFileSync } from "node:fs";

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
  it("uses the exact case-sensitive path of the real uploaded PDF", () => {
    expect(profile.resume).toBe("/Pramila_Yamgar_Resume.pdf");
    const pdf = readFileSync(`public${profile.resume}`);
    expect(pdf.subarray(0, 5).toString()).toBe("%PDF-");
  });
  it("downloads the resume instead of opening a new tab", () => {
    render(<LinkButton href={profile.resume} download newTab>Download Resume</LinkButton>);
    const link = screen.getByRole("link", { name: "Download Resume" });
    expect(link).toHaveAttribute("href", "/Pramila_Yamgar_Resume.pdf");
    expect(link).toHaveAttribute("download");
    expect(link).not.toHaveAttribute("target");
  });
  it("opens the contact resume in a new tab", () => {
    render(<LinkButton href={profile.resume} newTab>Resume</LinkButton>);
    const link = screen.getByRole("link", { name: "Resume" });
    expect(link).toHaveAttribute("href", "/Pramila_Yamgar_Resume.pdf");
    expect(link).toHaveAttribute("target", "_blank");
  });
  it("keeps resume downloads disabled when no URL is provided", () => {
    render(<LinkButton href="" download>Download Resume</LinkButton>);
    expect(screen.getByRole("button", { name: "Download Resume" })).toBeDisabled();
  });
});