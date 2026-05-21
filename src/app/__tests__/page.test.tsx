import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Home from "../page";

describe("Home Page", () => {
  it("renders the dashboard headers and status correctly", () => {
    render(<Home />);

    expect(screen.getByText("SRE_DASHBOARD / CONSOLE")).toBeInTheDocument();
    expect(screen.getByText("Active Session: SECURE_SSH // operator: sachin.patel@infra-node")).toBeInTheDocument();
    expect(screen.getByText("Cluster Connection: SECURE (100% OK)")).toBeInTheDocument();
  });

  it("renders all bento components successfully", () => {
    render(<Home />);

    // Check presence of Header and Footer elements
    expect(screen.getByRole("banner")).toBeInTheDocument(); // Header
    expect(screen.getByRole("contentinfo")).toBeInTheDocument(); // Footer

    // Check components within main grid
    expect(screen.getByText("SYSTEM STATUS:")).toBeInTheDocument(); // Footer status
    expect(screen.getByText("Platform Availability (SLA)")).toBeInTheDocument(); // KPI
    expect(screen.getByText("SYSTEM_DEPS_RADAR / INFRASTRUCTURE DOMAINS")).toBeInTheDocument(); // Tech Stack Radar
    expect(screen.getByText("Available for Contract & SRE Roles")).toBeInTheDocument(); // Profile Card
  });

  it("renders case study posts with links and details", () => {
    render(<Home />);

    expect(screen.getByText("PRODUCTION_POST_MORTEMS / CASE_STUDIES")).toBeInTheDocument();

    // Morgan Stanley case study
    expect(screen.getByText("Morgan Stanley (Eaton Vance Engagement)")).toBeInTheDocument();
    expect(screen.getByText("SecOps Modernization & Federated Identity Migration")).toBeInTheDocument();
    const morganLink = screen.getByRole("link", { name: "less /var/log/morgan-stanley-secops.log" });
    expect(morganLink).toBeInTheDocument();
    expect(morganLink).toHaveAttribute("href", "/projects/morgan-stanley-secops");

    // T-Mobile case study
    expect(screen.getByText("T-Mobile")).toBeInTheDocument();
    expect(screen.getByText("Enterprise Data Platform & Event-Driven Scaling")).toBeInTheDocument();
    const tmobileLink = screen.getByRole("link", { name: "less /var/log/t-mobile-aks.log" });
    expect(tmobileLink).toBeInTheDocument();
    expect(tmobileLink).toHaveAttribute("href", "/projects/t-mobile-aks");

    // Northwestern Mutual case study
    expect(screen.getByText("Northwestern Mutual")).toBeInTheDocument();
    expect(screen.getByText("GitOps Continuous Delivery & Cloud-Native Migration")).toBeInTheDocument();
    const nwLink = screen.getByRole("link", { name: "less /var/log/northwestern-mutual-gitops.log" });
    expect(nwLink).toBeInTheDocument();
    expect(nwLink).toHaveAttribute("href", "/projects/northwestern-mutual-gitops");
  });
});
