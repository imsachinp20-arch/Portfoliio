"use client";

import { useState, useEffect, useRef } from "react";
import { Terminal as TerminalIcon, Maximize2, Minimize2, Circle } from "lucide-react";

interface TerminalLine {
  text: string;
  type: "system" | "input" | "output";
}

export default function TerminalHero() {
  const [history, setHistory] = useState<TerminalLine[]>([]);
  const [inputVal, setInputVal] = useState("");
  const [booting, setBooting] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Simulation of boot sequence
  useEffect(() => {
    const bootLogs = [
      { text: "[SYSTEM]: Initializing SRE connection to nodes...", type: "system" as const },
      { text: "[SYSTEM]: Authenticating federated OIDC credentials...", type: "system" as const },
      { text: "[SYSTEM]: Entra ID tokens verified. Service Principal status: ACTIVE", type: "system" as const },
      { text: "[SYSTEM]: Downloading IaC state file from storage container...", type: "system" as const },
      { text: "[SYSTEM]: Deployment environment initialized successfully.", type: "system" as const },
      { text: "--------------------------------------------------------", type: "system" as const },
      { text: "Welcome to Sachin Patel SRE Terminal v1.4.0", type: "system" as const },
      { text: "Type 'help' to query profile metadata, or double click the console.", type: "system" as const },
      { text: "--------------------------------------------------------", type: "system" as const },
    ];

    let currentLogIndex = 0;
    const interval = setInterval(() => {
      if (currentLogIndex < bootLogs.length) {
        const nextLog = bootLogs[currentLogIndex];
        setHistory((prev) => [...prev, nextLog]);
        currentLogIndex++;
      } else {
        clearInterval(interval);
        setBooting(false);
      }
    }, 350);

    return () => clearInterval(interval);
  }, []);

  // Scroll to bottom on updates
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [history]);

  const handleCommand = (cmd: string) => {
    const cleanCmd = cmd.trim().toLowerCase();
    const newLines: TerminalLine[] = [
      { text: `sachin@infra-node:~$ ${cmd}`, type: "input" }
    ];

    switch (cleanCmd) {
      case "help":
        newLines.push(
          { text: "Available commands:", type: "output" },
          { text: "  skills      - Query core DevOps/SRE tech stack by domain", type: "output" },
          { text: "  metrics     - Get latest infrastructure and business impact KPIs", type: "output" },
          { text: "  contact     - Reveal secure contact methods and channels", type: "output" },
          { text: "  resume      - Retrieve and download offline DOCX resume", type: "output" },
          { text: "  clear       - Purge current terminal history log", type: "output" }
        );
        break;

      case "skills":
        newLines.push(
          { text: "CLOUDS:       Azure (AKS, ADF, Databricks), AWS (EKS, EC2, RDS, Lambda)", type: "output" },
          { text: "IAC & GITOPS: Terraform, Terragrunt, Ansible Tower, GitLab CI, ArgoCD", type: "output" },
          { text: "SECURITY:     OIDC federation, HashiCorp Vault, SonarQube, OPA/Gatekeeper", type: "output" },
          { text: "OBSERVABILITY: Splunk, Datadog, Prometheus, Grafana, PagerDuty, APMs", type: "output" }
        );
        break;

      case "metrics":
        newLines.push(
          { text: "METRICS REPORT [us-east-1]:", type: "output" },
          { text: "  - AKS High Availability:    99.99% (SLA)", type: "output" },
          { text: "  - Env Provisioning Speed:  < 4 hours (vs. 3 weeks legacy)", type: "output" },
          { text: "  - Microservices Migration: 60+ migrated to AKS with Helm", type: "output" },
          { text: "  - Platform Spend Savings:   -27% (KEDA autoscaling & right-sizing)", type: "output" },
          { text: "  - Critical CVEs Blocked:   88% (via pipeline security gates)", type: "output" }
        );
        break;

      case "contact":
        newLines.push(
          { text: "CONTACT CHANNELS:", type: "output" },
          { text: "  - Email:    sachin.patel@email.com", type: "output" },
          { text: "  - Phone:    (404) 555-0142", type: "output" },
          { text: "  - Location: Royal Palm Beach, FL (Open to Hybrid/Remote)", type: "output" },
          { text: "  - LinkedIn: linkedin.com/in/sachinpatel", type: "output" }
        );
        break;

      case "resume":
        newLines.push(
          { text: "System redirecting to artifact download...", type: "output" },
          { text: "Downloading Sachin_Patel_Senior_DevOps_Engineer_Resume.docx...", type: "output" }
        );
        // Triggers download programmatically
        if (typeof window !== "undefined") {
          const link = document.createElement("a");
          link.href = "/resume/Sachin_Patel_Senior_DevOps_Engineer_Resume.docx";
          link.download = "Sachin_Patel_Senior_DevOps_Engineer_Resume.docx";
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
        }
        break;

      case "clear":
        setHistory([]);
        setInputVal("");
        return;

      case "":
        break;

      default:
        newLines.push({
          text: `bash: command not found: ${cmd}. Type 'help' for instructions.`,
          type: "output",
        });
    }

    setHistory((prev) => [...prev, ...newLines]);
    setInputVal("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleCommand(inputVal);
    }
  };

  const focusInput = () => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  return (
    <div
      onClick={focusInput}
      className="terminal-crt w-full bg-brand-terminal rounded-lg border border-slate-800 shadow-2xl h-[380px] flex flex-col font-mono text-sm overflow-hidden"
    >
      {/* Terminal Title Bar */}
      <div className="bg-slate-900 border-b border-slate-800 px-4 py-2 flex items-center justify-between select-none">
        <div className="flex items-center space-x-2">
          <Circle className="h-3 w-3 fill-red-500 text-red-500" />
          <Circle className="h-3 w-3 fill-yellow-500 text-yellow-500" />
          <Circle className="h-3 w-3 fill-green-500 text-green-500" />
        </div>
        <div className="flex items-center space-x-1.5 text-slate-400 text-xs">
          <TerminalIcon className="h-3.5 w-3.5 text-neon-blue" />
          <span>sachin@infra-node: ~</span>
        </div>
        <div className="w-[48px]"></div> {/* Spacer */}
      </div>

      {/* Terminal Display */}
      <div
        ref={containerRef}
        className="flex-1 p-4 overflow-y-auto space-y-1.5 scrollbar-thin scrollbar-thumb-slate-800"
      >
        {history.map((line, idx) => line && (
          <div
            key={idx}
            className={`whitespace-pre-wrap break-all leading-relaxed ${
              line.type === "system"
                ? "text-slate-500"
                : line.type === "input"
                ? "text-slate-100"
                : "text-neon-blue font-medium"
            }`}
          >
            {line.text}
          </div>
        ))}

        {/* Input prompt */}
        {!booting && (
          <div className="flex items-center text-slate-100">
            <span className="text-slate-400 font-bold shrink-0">
              sachin<span className="text-neon-blue">@</span>infra-node
              <span className="text-slate-500 font-normal">:~$</span>&nbsp;
            </span>
            <input
              ref={inputRef}
              type="text"
              className="flex-1 bg-transparent border-none outline-none text-slate-100 font-mono caret-neon-green"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              onKeyDown={handleKeyDown}
              autoFocus
              autoComplete="off"
              spellCheck="false"
            />
          </div>
        )}
      </div>
    </div>
  );
}
