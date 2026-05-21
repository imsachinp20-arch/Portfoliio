"use client";

import { useEffect, useState } from "react";
import { Play, CheckCircle2, RotateCw, AlertTriangle, Terminal } from "lucide-react";

interface Step {
  id: number;
  name: string;
  duration: string;
  status: "idle" | "building" | "success" | "failed";
}

export default function PipelineStatus() {
  const [currentStep, setCurrentStep] = useState(0);
  const [pipelineLogs, setPipelineLogs] = useState<string[]>([]);
  const [runId, setRunId] = useState(284);
  const [steps, setSteps] = useState<Step[]>([
    { id: 1, name: "Lint & SAST (SonarQube)", duration: "12s", status: "idle" },
    { id: 2, name: "SecOps Scan (Trivy/SCA)", duration: "18s", status: "idle" },
    { id: 3, name: "Docker Image Build", duration: "42s", status: "idle" },
    { id: 4, name: "Terraform Plan & Apply", duration: "25s", status: "idle" },
    { id: 5, name: "Kubernetes Pod Rollout", duration: "15s", status: "idle" },
  ]);

  useEffect(() => {
    // Pipeline loop logic
    const stepCount = steps.length;
    
    // Log setup helper
    const logMap: Record<number, string[]> = {
      0: [
        `[Run #${runId}] Initializing GitHub Actions runner...`,
        `[Run #${runId}] Fetching git commit: e8f9a2b - opt(keda): scale HPA`,
        `[Step 1/5] Running SonarQube quality gate scan...`,
        `[Step 1/5] SAST code quality check: PASSED (0 bugs, 0 vulnerabilities)`
      ],
      1: [
        `[Step 2/5] Running Trivy dependency security analysis...`,
        `[Step 2/5] Scan complete. 0 critical vulnerabilities, 2 low warnings. OK.`
      ],
      2: [
        `[Step 3/5] Baking Docker image layers using BuildKit...`,
        `[Step 3/5] Layer cache hit. Pushing artifact to JFrog Artifactory...`,
        `[Step 3/5] Image digest: sha256:2b781a9... SUCCESS`
      ],
      3: [
        `[Step 4/5] Initializing Terraform cloud backend...`,
        `[Step 4/5] terraform apply -auto-approve`,
        `[Step 4/5] Azure AKS cluster state: active. Resources updated: 2`
      ],
      4: [
        `[Step 5/5] Deploying Helm charts to aks-production-east...`,
        `[Step 5/5] Sub-3% change failure check. Pod rollout started...`,
        `[Step 5/5] KEDA event scaled successfully. Traffic split 100%.`,
        `[SYSTEM]: PIPELINE RUN #${runId} COMPLETED SUCCESSFULLY IN 1m 52s`
      ]
    };

    const interval = setInterval(() => {
      setSteps((prevSteps) => {
        const nextSteps = prevSteps.map((step, idx) => {
          if (idx < currentStep) return { ...step, status: "success" as const };
          if (idx === currentStep) return { ...step, status: "building" as const };
          return { ...step, status: "idle" as const };
        });
        return nextSteps;
      });

      // Add corresponding logs
      if (logMap[currentStep]) {
        setPipelineLogs((prev) => {
          // Keep only the last 7 lines to avoid overflow
          const merged = [...prev, ...logMap[currentStep]];
          return merged.slice(-7);
        });
      }

      if (currentStep < stepCount) {
        setCurrentStep((prev) => prev + 1);
      } else {
        // Reset pipeline for continuous dashboard simulation
        setTimeout(() => {
          setRunId((r) => r + 1);
          setCurrentStep(0);
          setPipelineLogs([]);
          setSteps((prev) => prev.map((s) => ({ ...s, status: "idle" })));
        }, 5000);
      }
    }, 4000); // Progress step every 4s

    return () => clearInterval(interval);
  }, [currentStep, runId, steps.length]);

  return (
    <div className="bg-brand-surface border border-slate-800 rounded-lg p-5 flex flex-col h-full">
      {/* Title */}
      <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-900 select-none">
        <div className="flex items-center space-x-2">
          <RotateCw className="h-4 w-4 text-neon-amber animate-spin" />
          <h3 className="font-mono text-xs font-semibold text-slate-300">
            ACTIVE PIPELINE / RUN #{runId}
          </h3>
        </div>
        <span className="text-[10px] font-mono text-neon-amber bg-neon-amber/5 px-2 py-0.5 rounded border border-neon-amber/20">
          BUILDING
        </span>
      </div>

      {/* Visual Pipeline Graph */}
      <div className="space-y-3.5 mb-5 flex-1 justify-center flex flex-col">
        {steps.map((step, idx) => (
          <div key={step.id} className="flex items-center justify-between font-mono text-xs">
            <div className="flex items-center space-x-3">
              {step.status === "success" && (
                <CheckCircle2 className="h-4 w-4 text-neon-green shrink-0" />
              )}
              {step.status === "building" && (
                <span className="relative flex h-4 w-4 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon-amber opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-4 w-4 bg-neon-amber flex items-center justify-center">
                    <RotateCw className="h-2.5 w-2.5 text-brand-canvas animate-spin" />
                  </span>
                </span>
              )}
              {step.status === "idle" && (
                <span className="h-4 w-4 rounded-full border border-slate-700 bg-slate-950 shrink-0"></span>
              )}

              <span
                className={`font-medium ${
                  step.status === "building"
                    ? "text-neon-amber font-bold"
                    : step.status === "success"
                    ? "text-slate-300"
                    : "text-slate-500"
                }`}
              >
                {step.name}
              </span>
            </div>
            <span className="text-[10px] text-slate-500">{step.duration}</span>
          </div>
        ))}
      </div>

      {/* Embedded Terminal Logs */}
      <div className="bg-brand-terminal border border-slate-850 rounded p-3 font-mono text-[10px] leading-relaxed h-[110px] overflow-hidden flex flex-col justify-end">
        <div className="flex items-center space-x-1.5 text-slate-500 border-b border-slate-900 pb-1 mb-1.5">
          <Terminal className="h-3.5 w-3.5 text-neon-blue" />
          <span>live-agent-output.log</span>
        </div>
        <div className="flex-1 flex flex-col justify-end overflow-hidden space-y-1">
          {pipelineLogs.map((log, idx) => (
            <div
              key={idx}
              className={`truncate ${
                log.includes("COMPLETED")
                  ? "text-neon-green font-semibold"
                  : log.includes("PASSED") || log.includes("SUCCESS")
                  ? "text-neon-blue"
                  : log.includes("apply")
                  ? "text-neon-purple"
                  : "text-slate-400"
              }`}
            >
              {log}
            </div>
          ))}
          {pipelineLogs.length === 0 && (
            <div className="text-slate-600 italic">Awaiting runner initialization...</div>
          )}
        </div>
      </div>
    </div>
  );
}
