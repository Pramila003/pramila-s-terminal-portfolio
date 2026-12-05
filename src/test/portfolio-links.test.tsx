import { fireEvent, render, screen, cleanup, waitFor } from "@testing-library/react";
import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { profile } from "@/data/portfolio";
import { LinkButton } from "@/components/portfolio/Terminal";
import { Contact } from "@/components/portfolio/Sections";
import { readFileSync } from "node:fs";

afterEach(cleanup);
beforeAll(() => {
  vi.stubGlobal("IntersectionObserver", class {
    observe() {}
    unobserve() {}
    disconnect() {}
  });
});
afterAll(() => vi.unstubAllGlobals());

describe("Owner-provided portfolio links", () => {
  it("uses the verified GitHub profile", () => {
    expect(profile.github).toBe("https://github.com/Pramila003");
  });
  it("uses the owner-provided LinkedIn profile in a new tab", () => {
    expect(profile.linkedin).toBe("https://www.linkedin.com/in/pramila-yamgar/");
    render(<LinkButton href={profile.linkedin}>LinkedIn</LinkButton>);
    expect(screen.getByRole("link", { name: "LinkedIn" })).toHaveAttribute("href", "https://www.linkedin.com/in/pramila-yamgar/");
    expect(screen.getByRole("link", { name: "LinkedIn" })).toHaveAttribute("target", "_blank");
  });
  it("uses the owner-provided email for the contact card and email action", () => {
    expect(profile.email).toBe("pramilayamgar2705@gmail.com");
    render(<Contact />);
    expect(screen.getByText(profile.email)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Send me an email" })).toHaveAttribute("href", "mailto:pramilayamgar2705@gmail.com");
  });
  it("opens Gmail compose with the verified recipient and subject", () => {
    render(<Contact />);
    const gmail = screen.getByRole("link", { name: "Open Gmail" });
    expect(gmail).toHaveAttribute("href", "https://mail.google.com/mail/?view=cm&fs=1&to=pramilayamgar2705%40gmail.com&su=Portfolio%20Inquiry");
    expect(gmail).toHaveAttribute("target", "_blank");
  });
  it("copies the email address and shows confirmation", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText } });
    render(<Contact />);
    fireEvent.click(screen.getByRole("button", { name: "Copy Email" }));
    await waitFor(() => expect(writeText).toHaveBeenCalledWith(profile.email));
    expect(screen.getByRole("button", { name: "Email copied!" })).toBeInTheDocument();
  });
  it("uses the owner's confirmed location", () => {
    expect(profile.location).toBe("Pune, Maharashtra, India");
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
  it("preserves native resume download from the contact section", () => {
    render(<Contact />);
    const link = screen.getByRole("link", { name: "Download Resume" });
    expect(link).toHaveAttribute("href", "/Pramila_Yamgar_Resume.pdf");
    expect(link).toHaveAttribute("download");
    expect(link).not.toHaveAttribute("target");
  });
  it("keeps resume downloads disabled when no URL is provided", () => {
    render(<LinkButton href="" download>Download Resume</LinkButton>);
    expect(screen.getByRole("button", { name: "Download Resume" })).toBeDisabled();
  });
});
