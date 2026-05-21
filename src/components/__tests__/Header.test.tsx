import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Header from "../Header";

describe("Header Component", () => {
  it("renders logo link correctly", () => {
    render(<Header />);
    const logoLink = screen.getByRole("link", { name: /sachin.*@.*infra-node/ });
    expect(logoLink).toBeInTheDocument();
    expect(logoLink).toHaveAttribute("href", "/");
  });

  it("renders navigation link for ./dashboard correctly", () => {
    render(<Header />);
    const dashboardLink = screen.getByRole("link", { name: "./dashboard" });
    expect(dashboardLink).toBeInTheDocument();
    expect(dashboardLink).toHaveAttribute("href", "/");
  });

  it("renders social links with appropriate hrefs", () => {
    render(<Header />);
    const gitHubLink = screen.getByTitle("GitHub");
    const linkedInLink = screen.getByTitle("LinkedIn");

    expect(gitHubLink).toBeInTheDocument();
    expect(gitHubLink).toHaveAttribute("href", "https://github.com/sachinpatel");
    expect(gitHubLink).toHaveAttribute("target", "_blank");

    expect(linkedInLink).toBeInTheDocument();
    expect(linkedInLink).toHaveAttribute("href", "https://linkedin.com/in/sachinpatel");
    expect(linkedInLink).toHaveAttribute("target", "_blank");
  });

  it("renders resume download button correctly", () => {
    render(<Header />);
    const resumeLink = screen.getByRole("link", { name: /resume/i });
    expect(resumeLink).toBeInTheDocument();
    expect(resumeLink).toHaveAttribute("href", "/resume/Sachin_Patel_Senior_DevOps_Engineer_Resume.docx");
    expect(resumeLink).toHaveAttribute("download");
  });
});
