import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import KpiDashboard from "../KpiDashboard";

describe("KpiDashboard Component", () => {
  it("renders all KPI metrics and labels correctly", () => {
    render(<KpiDashboard />);

    // Platform Availability (SLA)
    expect(screen.getByText("Platform Availability (SLA)")).toBeInTheDocument();
    expect(screen.getByText("99.99%")).toBeInTheDocument();
    expect(screen.getByText("Target: 99.9% | Actual: 99.992%")).toBeInTheDocument();

    // Environment Provisioning
    expect(screen.getByText("Environment Provisioning")).toBeInTheDocument();
    expect(screen.getByText("< 4 Hrs")).toBeInTheDocument();
    expect(screen.getByText("Legacy: 3 Weeks | -95% Cycle Time")).toBeInTheDocument();

    // Platform Cost Reduction
    expect(screen.getByText("Platform Cost Reduction")).toBeInTheDocument();
    expect(screen.getByText("27%")).toBeInTheDocument();
    expect(screen.getByText("AKS Autoscaling, Spot & FinOps")).toBeInTheDocument();

    // SecOps Vulnerability Block
    expect(screen.getByText("SecOps Vulnerability Block")).toBeInTheDocument();
    expect(screen.getByText("88%")).toBeInTheDocument();
    expect(screen.getByText("1.5k+ Vulnerabilities Blocked at SDLC")).toBeInTheDocument();
  });
});
