import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen } from "@testing-library/react";
import Footer from "../Footer";

describe("Footer Component", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("renders status indicator and environment name correctly", () => {
    render(<Footer />);
    expect(screen.getByText("SYSTEM STATUS:")).toBeInTheDocument();
    expect(screen.getByText("ONLINE")).toBeInTheDocument();
    expect(screen.getByText("Region: us-east-1")).toBeInTheDocument();
  });

  it("displays correct Git and environment metadata with fallbacks", () => {
    render(<Footer />);
    expect(screen.getByText("main")).toBeInTheDocument();
    expect(screen.getByText("git:8f7a9d2")).toBeInTheDocument();
    expect(screen.getByText("env:test")).toBeInTheDocument(); // vitest runs with NODE_ENV=test
  });

  it("uses process.env values if provided", () => {
    vi.stubEnv("NEXT_PUBLIC_BRANCH_NAME", "release-v1.0");
    vi.stubEnv("NEXT_PUBLIC_COMMIT_SHA", "a1b2c3d");
    vi.stubEnv("NODE_ENV", "staging");

    render(<Footer />);
    expect(screen.getByText("release-v1.0")).toBeInTheDocument();
    expect(screen.getByText("git:a1b2c3d")).toBeInTheDocument();
    expect(screen.getByText("env:staging")).toBeInTheDocument();
  });

  it("displays correct build time client-side", async () => {
    const today = new Date().toISOString().split("T")[0];
    render(<Footer />);
    expect(await screen.findByText(`Built: ${today}`)).toBeInTheDocument();
  });

  it("displays environment build time if set", async () => {
    vi.stubEnv("NEXT_PUBLIC_BUILD_TIME", "2026-05-20");
    render(<Footer />);
    expect(await screen.findByText("Built: 2026-05-20")).toBeInTheDocument();
  });

  it("contains copyright notice with current year", () => {
    render(<Footer />);
    const currentYear = new Date().getFullYear();
    expect(screen.getByText(new RegExp(`© ${currentYear} Sachin Patel`))).toBeInTheDocument();
  });
});
