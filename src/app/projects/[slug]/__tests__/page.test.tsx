import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import ProjectPage from "../page";
import { useParams } from "next/navigation";

vi.mock("next/navigation", () => ({
  useParams: vi.fn(),
}));

describe("Project details page (slug)", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders SecOps Modernization project details correctly", () => {
    vi.mocked(useParams).mockReturnValue({ slug: "morgan-stanley-secops" });

    render(<ProjectPage />);

    expect(screen.getByRole("heading", { name: "SecOps Modernization & Federated Identity Migration" })).toBeInTheDocument();
    expect(screen.getByText("Client: Morgan Stanley (Eaton Vance Engagement) | Timeline: Jan 2024 - Present")).toBeInTheDocument();
    expect(screen.getByText("Lead SRE & SecOps Architect")).toBeInTheDocument();
    expect(screen.getByText(/Modernize platform security across Eaton Vance/)).toBeInTheDocument();

    // Verify before/after items
    expect(screen.getByText("Provisioning Speed")).toBeInTheDocument();
    expect(screen.getByText("3 weeks (Ticket queue with manual configurations)")).toBeInTheDocument();
    expect(screen.getByText("Under 4 hours (Modular Terraform + GitHub landing zones)")).toBeInTheDocument();

    // Verify metrics
    expect(screen.getByText("88% reduction in critical and high vulnerabilities reaching production.")).toBeInTheDocument();
  });

  it("renders T-Mobile event-driven scaling project details correctly", () => {
    vi.mocked(useParams).mockReturnValue({ slug: "t-mobile-aks" });

    render(<ProjectPage />);

    expect(screen.getByRole("heading", { name: "Enterprise Data Platform & Event-Driven Scaling" })).toBeInTheDocument();
    expect(screen.getByText("Client: T-Mobile | Timeline: May 2022 - Jan 2024")).toBeInTheDocument();
    expect(screen.getByText("Senior DevOps Engineer / SRE")).toBeInTheDocument();
    expect(screen.getByText(/Address scalability issues and compute inefficiencies/)).toBeInTheDocument();

    // Verify metrics
    expect(screen.getByText("Saved 27% in cloud compute spend by optimizing node pools, autoscaling, and spot nodes.")).toBeInTheDocument();
  });

  it("renders Northwestern Mutual GitOps project details correctly", () => {
    vi.mocked(useParams).mockReturnValue({ slug: "northwestern-mutual-gitops" });

    render(<ProjectPage />);

    expect(screen.getByRole("heading", { name: "GitOps Continuous Deployment & Cloud-Native Migration" })).toBeInTheDocument();
    expect(screen.getByText("Client: Northwestern Mutual | Timeline: Dec 2017 - Feb 2022")).toBeInTheDocument();

    // Verify metrics
    expect(screen.getByText("Reduced rollback duration from 25 minutes to under 90 seconds using blue-green release patterns.")).toBeInTheDocument();
  });

  it("renders a PROJECT_NOT_FOUND page when the slug is invalid", () => {
    vi.mocked(useParams).mockReturnValue({ slug: "non-existent-project" });

    render(<ProjectPage />);

    expect(screen.getByRole("heading", { name: "SEV-4 STATUS: PROJECT_NOT_FOUND" })).toBeInTheDocument();
    expect(screen.getByText("The requested project log path does not exist in our system database.")).toBeInTheDocument();
    
    const backLink = screen.getByRole("link", { name: "cd .." });
    expect(backLink).toBeInTheDocument();
    expect(backLink).toHaveAttribute("href", "/");
  });
});
