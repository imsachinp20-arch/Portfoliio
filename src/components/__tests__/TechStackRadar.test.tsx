import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import TechStackRadar from "../TechStackRadar";

describe("TechStackRadar Component", () => {
  it("renders the domain headers correctly", () => {
    render(<TechStackRadar />);

    expect(screen.getByText("SYSTEM_DEPS_RADAR / INFRASTRUCTURE DOMAINS")).toBeInTheDocument();
    expect(screen.getByText("Infrastructure as Code & Config")).toBeInTheDocument();
    expect(screen.getByText("Orchestration & Containerization")).toBeInTheDocument();
    expect(screen.getByText("CI/CD, Release & GitOps")).toBeInTheDocument();
    expect(screen.getByText("Observability, SRE & SecOps")).toBeInTheDocument();
  });

  it("renders key technologies and skills under their respective domains", () => {
    render(<TechStackRadar />);

    // IaC
    expect(screen.getByText("Terraform")).toBeInTheDocument();
    expect(screen.getByText("Ansible / Tower")).toBeInTheDocument();

    // Orchestration
    expect(screen.getByText("Kubernetes (AKS / EKS)")).toBeInTheDocument();
    expect(screen.getByText("KEDA")).toBeInTheDocument();

    // CI/CD
    expect(screen.getByText("GitHub Actions")).toBeInTheDocument();
    expect(screen.getByText("ArgoCD")).toBeInTheDocument();

    // Observability/SecOps
    expect(screen.getByText("Splunk / Datadog")).toBeInTheDocument();
    expect(screen.getByText("OPA / Gatekeeper")).toBeInTheDocument();
  });

  it("displays correct proficiency level badges", () => {
    render(<TechStackRadar />);
    // "Expert" levels are rendered
    const expertBadges = screen.getAllByText("Expert");
    expect(expertBadges.length).toBeGreaterThan(0);

    // "Advanced" levels are rendered
    const advancedBadges = screen.getAllByText("Advanced");
    expect(advancedBadges.length).toBeGreaterThan(0);
  });
});
