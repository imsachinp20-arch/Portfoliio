import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, act } from "@testing-library/react";
import PipelineStatus from "../PipelineStatus";

describe("PipelineStatus Component", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("renders the initial pipeline run status and logs", () => {
    render(<PipelineStatus />);

    // Renders the header and runner initialization logs
    expect(screen.getByText(/ACTIVE PIPELINE \/ RUN #284/)).toBeInTheDocument();
    expect(screen.getByText("BUILDING")).toBeInTheDocument();
    expect(screen.getByText("Awaiting runner initialization...")).toBeInTheDocument();

    // Verify all steps are initially rendered
    expect(screen.getByText("Lint & SAST (SonarQube)")).toBeInTheDocument();
    expect(screen.getByText("SecOps Scan (Trivy/SCA)")).toBeInTheDocument();
    expect(screen.getByText("Docker Image Build")).toBeInTheDocument();
    expect(screen.getByText("Terraform Plan & Apply")).toBeInTheDocument();
    expect(screen.getByText("Kubernetes Pod Rollout")).toBeInTheDocument();
  });

  it("advances steps and appends logs on interval triggers", () => {
    render(<PipelineStatus />);

    // Advance 4 seconds for step 1 execution
    act(() => {
      vi.advanceTimersByTime(4000);
    });

    // Step 1 logs should now be present
    expect(screen.getByText(/Initializing GitHub Actions runner/)).toBeInTheDocument();
    expect(screen.getByText(/SAST code quality check: PASSED/)).toBeInTheDocument();

    // Advance another 4 seconds for step 2 execution
    act(() => {
      vi.advanceTimersByTime(4000);
    });

    expect(screen.getByText(/Running Trivy dependency security analysis/)).toBeInTheDocument();
    expect(screen.getByText(/0 critical vulnerabilities, 2 low warnings. OK./)).toBeInTheDocument();
  });

  it("handles the full pipeline run and increments run ID on reset", () => {
    render(<PipelineStatus />);

    // Advance timers to complete all 5 steps (5 steps * 4000ms = 20000ms)
    for (let i = 0; i < 5; i++) {
      act(() => {
        vi.advanceTimersByTime(4000);
      });
    }

    // Verify final logs are rendered
    expect(screen.getByText(/Deploying Helm charts to aks-production-east/)).toBeInTheDocument();
    expect(screen.getByText(/PIPELINE RUN #284 COMPLETED SUCCESSFULLY/)).toBeInTheDocument();

    // The reset trigger happens 5 seconds after currentStep >= steps.length (which is reached on step 6, i.e., at 20000ms tick,
    // currentStep is set to 5. Next tick at 24000ms triggers the else branch, launching the 5000ms setTimeout).
    // Let's advance 4000ms to trigger the else branch.
    act(() => {
      vi.advanceTimersByTime(4000);
    });
    // Now the 5000ms timer is active. Let's advance it by 5000ms.
    act(() => {
      vi.advanceTimersByTime(5000);
    });

    // Verify run ID incremented to 285, logs are empty/awaiting runner, steps reset
    expect(screen.getByText(/ACTIVE PIPELINE \/ RUN #285/)).toBeInTheDocument();
    expect(screen.getByText("Awaiting runner initialization...")).toBeInTheDocument();
  });
});
