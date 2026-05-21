"use client";

import { motion } from "framer-motion";
import { Server, Settings, RotateCcw, LineChart } from "lucide-react";

interface TechItem {
  name: string;
  level: "Expert" | "Advanced" | "Working";
  type: string;
}

interface DomainGroup {
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  items: TechItem[];
}

export default function TechStackRadar() {
  const domains: DomainGroup[] = [
    {
      title: "Infrastructure as Code & Config",
      icon: Server,
      color: "text-neon-blue border-neon-blue/30",
      items: [
        { name: "Terraform", level: "Expert", type: "IaC" },
        { name: "Terragrunt", level: "Expert", type: "IaC Wrap" },
        { name: "Ansible / Tower", level: "Expert", type: "Config" },
        { name: "ARM Templates / Bicep", level: "Advanced", type: "Azure IaC" },
        { name: "Packer", level: "Advanced", type: "Image Bake" },
      ],
    },
    {
      title: "Orchestration & Containerization",
      icon: Settings,
      color: "text-neon-green border-neon-green/30",
      items: [
        { name: "Kubernetes (AKS / EKS)", level: "Expert", type: "Orchestrator" },
        { name: "Docker", level: "Expert", type: "Containers" },
        { name: "Helm / Helm Charts", level: "Expert", type: "Pkg Manager" },
        { name: "KEDA", level: "Expert", type: "Event Scaling" },
        { name: "Istio Service Mesh", level: "Advanced", type: "Networking" },
      ],
    },
    {
      title: "CI/CD, Release & GitOps",
      icon: RotateCcw,
      color: "text-neon-amber border-neon-amber/30",
      items: [
        { name: "GitHub Actions", level: "Expert", type: "CI/CD & OIDC" },
        { name: "GitLab CI", level: "Expert", type: "GitOps Pipelines" },
        { name: "Jenkins (Master/Agent)", level: "Expert", type: "Legacy CI" },
        { name: "ArgoCD", level: "Advanced", type: "GitOps Pull" },
        { name: "UrbanCode / Spinnaker", level: "Advanced", type: "CD Engines" },
      ],
    },
    {
      title: "Observability, SRE & SecOps",
      icon: LineChart,
      color: "text-neon-purple border-neon-purple/30",
      items: [
        { name: "Splunk / Datadog", level: "Expert", type: "APM & Logs" },
        { name: "Prometheus / Grafana", level: "Expert", type: "Metrics" },
        { name: "JFrog Artifactory & Xray", level: "Expert", type: "SecOps / SCA" },
        { name: "SonarQube & Checkmarx", level: "Expert", type: "SAST Scan" },
        { name: "OPA / Gatekeeper", level: "Advanced", type: "Policy-as-Code" },
      ],
    },
  ];

  return (
    <div className="bg-brand-surface border border-slate-800 rounded-lg p-6">
      <div className="flex items-center space-x-2 mb-6">
        <span className="h-2 w-2 rounded-full bg-neon-blue animate-pulse"></span>
        <h3 className="font-mono text-xs uppercase tracking-widest text-slate-400">
          SYSTEM_DEPS_RADAR / INFRASTRUCTURE DOMAINS
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {domains.map((domain, dIdx) => (
          <motion.div
            key={dIdx}
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: dIdx * 0.1 }}
            className={`border rounded-lg p-4 bg-brand-canvas/50 relative overflow-hidden ${domain.color.split(" ")[1]}`}
          >
            {/* Header */}
            <div className="flex items-center space-x-2.5 mb-4 pb-2 border-b border-slate-800">
              <domain.icon className={`h-4.5 w-4.5 ${domain.color.split(" ")[0]}`} />
              <h4 className="font-mono text-sm font-semibold text-slate-200">
                {domain.title}
              </h4>
            </div>

            {/* List of Skills */}
            <div className="space-y-2.5">
              {domain.items.map((skill, sIdx) => (
                <div key={sIdx} className="flex items-center justify-between font-mono text-xs">
                  <div className="flex items-center space-x-2">
                    <span className="text-slate-500 font-bold">&#8250;</span>
                    <span className="text-slate-300 font-medium">{skill.name}</span>
                    <span className="text-[10px] text-slate-500 bg-brand-surface px-1.5 py-0.5 rounded-sm">
                      {skill.type}
                    </span>
                  </div>
                  <span
                    className={`text-[10px] px-2 py-0.5 rounded font-bold border ${
                      skill.level === "Expert"
                        ? "bg-neon-green/5 text-neon-green border-neon-green/20"
                        : skill.level === "Advanced"
                        ? "bg-neon-blue/5 text-neon-blue border-neon-blue/20"
                        : "bg-slate-850 text-slate-400 border-slate-700"
                    }`}
                  >
                    {skill.level}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
