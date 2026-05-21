"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ArrowLeft, Terminal, AlertTriangle, ShieldCheck, CheckCircle2, FileCode } from "lucide-react";

interface ProjectData {
  title: string;
  client: string;
  severity: string;
  role: string;
  timeline: string;
  technologies: string[];
  mission: string;
  scale: string;
  before: { param: string; val: string }[];
  after: { param: string; val: string }[];
  architectureSummary: string;
  metrics: string[];
  learnings: string[];
}

const projectsDb: Record<string, ProjectData> = {
  "morgan-stanley-secops": {
    title: "SecOps Modernization & Federated Identity Migration",
    client: "Morgan Stanley (Eaton Vance Engagement)",
    severity: "SEV-0 LEGACY SECURITY RISK (MITIGATED)",
    role: "Lead SRE & SecOps Architect",
    timeline: "Jan 2024 - Present",
    technologies: ["Azure AKS", "GitHub Actions", "Terraform", "JFrog Artifactory", "OPA / Gatekeeper", "OIDC"],
    mission: "Modernize platform security across Eaton Vance asset management workloads. Address the critical risk of 300+ long-lived service principal keys stored statically in application repositories, lack of SAST/SCA security gates, and slow manual cloud provisioning processes.",
    scale: "Partnering with 12+ application teams; securing AKS cluster namespaces housing trading, portfolio management, and compliance systems.",
    before: [
      { param: "Provisioning Speed", val: "3 weeks (Ticket queue with manual configurations)" },
      { param: "Identity Security", val: "300+ long-lived service principal keys (high breach risk)" },
      { param: "Pipeline Checking", val: "Reactive monthly vulnerability scans (vulnerable artifacts in prod)" },
      { param: "Audit Prep", val: "Weeks of manual log collecting and compliance proof gathering" },
    ],
    after: [
      { param: "Provisioning Speed", val: "Under 4 hours (Modular Terraform + GitHub landing zones)" },
      { param: "Identity Security", val: "OIDC federated token exchange (zero long-lived credentials)" },
      { param: "Pipeline Checking", val: "SAST & SCA gates (blocked 1,500+ vulnerable artifacts)" },
      { param: "Audit Prep", val: "Policy-as-code (OPA) enforced in pipelines; zero critical findings" },
    ],
    architectureSummary: "Re-engineered Azure-based microservices architecture using declarative GitOps pipelines. Established a hub-and-spoke landing zone topology where subscription level security policy is enforced at the core, and application pods obtain workload identities dynamically via Entra ID federated credentials. Enforced Open Policy Agent (OPA) Gatekeeper rules in AKS namespaces to ensure only scanned, signed images from JFrog Artifactory are run.",
    metrics: [
      "88% reduction in critical and high vulnerabilities reaching production.",
      "Eliminated 300+ long-lived service principal keys, substituting temporary federated OIDC credentials.",
      "Zero audit findings during the latest internal and external SOX audit cycles.",
      "Cut AKS workload onboarding time from 3 weeks to under 4 hours for 12 adjacent teams."
    ],
    learnings: [
      "OIDC token federation is highly effective at reducing the credential exposure area but requires structured automated rotation configurations.",
      "Shifting compliance left through Policy-as-Code (OPA) is smoother for developers when custom VS Code linting rules are distributed alongside pipeline templates."
    ]
  },
  "t-mobile-aks": {
    title: "Enterprise Data Platform & Event-Driven Scaling",
    client: "T-Mobile",
    severity: "SEV-1 PERFORMANCE SCALE & SLA INEFFICIENCY (RESOLVED)",
    role: "Senior DevOps Engineer / SRE",
    timeline: "May 2022 - Jan 2024",
    technologies: ["Kubernetes (AKS)", "Helm", "GitLab CI", "Azure Databricks", "KEDA", "Apigee", "Splunk"],
    mission: "Address scalability issues and compute inefficiencies across T-Mobile's telemetry ingestion platforms. The legacy pipeline suffered from massive compute costs during peak hours and slow auto-scaling response times when handling billions of monthly telemetry events.",
    scale: "Telemetry ingestion platform handling billions of customer events monthly; containerized 40+ microservices.",
    before: [
      { param: "Compute Cost", val: "High baseline spend due to static provisioning for peak load" },
      { param: "Scale Delay", val: "10-15 minutes response lag using standard metrics autoscaling" },
      { param: "Release Cycle", val: "2 weeks release cycles with high manual validation overhead" },
      { param: "Incident MTTR", val: "4-6 hours average MTTR due to disjointed monitoring tools" },
    ],
    after: [
      { param: "Compute Cost", val: "27% compute spend reduction (AKS scale-to-zero, rightsizing)" },
      { param: "Scale Delay", val: "Sub-second scale triggers via event-driven metrics (KEDA)" },
      { param: "Release Cycle", val: "2 days release cycles (GitLab CI + Helm deployment pipelines)" },
      { param: "Incident MTTR", val: "Reduced MTTR by 50% (Centralized logging and SLO dashboards)" },
    ],
    architectureSummary: "Migrated 40+ legacy Java/Python telemetry ingestion jobs to Kubernetes (AKS) managed deployments. Configured event-driven scaling utilizing KEDA (Kubernetes Event-driven Autoscaling) hooked directly into Kafka queues. Integrated Apigee API Gateway policies to apply rate-limiting and throttling to public/partner facing APIs, and aggregated container metrics into centralized Splunk platforms.",
    metrics: [
      "Saved 27% in cloud compute spend by optimizing node pools, autoscaling, and spot nodes.",
      "Improved deployment cycle frequency from 2 weeks to 2 days.",
      "Reduced Change Failure Rate to under 3% across production AKS workloads.",
      "Halved average incident MTTR from 4 hours to under 2 hours via PagerDuty + Splunk SLI targets."
    ],
    learnings: [
      "KEDA event-driven autoscaling is highly responsive, but cool-down periods must be calibrated carefully to prevent pod 'thrashing' during fluctuating queue volumes.",
      "Transitioning legacy databases like Oracle to interact with cloud ingestion points works best when backed by circuit-breaker patterns."
    ]
  },
  "northwestern-mutual-gitops": {
    title: "GitOps Continuous Deployment & Cloud-Native Migration",
    client: "Northwestern Mutual",
    severity: "SEV-2 CONFIGURATION DRIFT & ARCHITECTURE DEVIATION (RESOLVED)",
    role: "Senior DevOps Engineer",
    timeline: "Dec 2017 - Feb 2022",
    technologies: ["Jenkins", "Azure DevOps", "GitLab CI", "Terraform", "Ansible Tower", "SonarQube", "Checkmarx"],
    mission: "Standardize release governance and build automation for over 200+ microservices. The existing landscape suffered from configuration drift across environments, inconsistent security testing in pipelines, and slow, manual rollback capabilities that threatened platform stability.",
    scale: "Standardized CI/CD templates and infrastructure-as-code for 200+ Java, .NET, and Python workloads across 30+ distributed teams.",
    before: [
      { param: "Configuration Drift", val: "Frequent (environments customized ad-hoc; code untracked)" },
      { param: "Deploy Frequency", val: "1-2 deployments per month per application team" },
      { param: "Rollback Protocol", val: "25 minutes manual intervention and configuration reset" },
      { param: "Security Gates", val: "Manual weekly reviews; vulnerabilities found late in release lifecycle" },
    ],
    after: [
      { param: "Configuration Drift", val: "Zero drift (reusable Terraform + GitOps declarative state)" },
      { param: "Deploy Frequency", val: "5x increase in deployment frequency (continuous delivery)" },
      { param: "Rollback Protocol", val: "Under 90 seconds automated rollback via canary/blue-green" },
      { param: "Security Gates", val: "Automated Checkmarx/SonarQube scans block PR merges" },
    ],
    architectureSummary: "Designed an enterprise CI/CD reference architecture implementing Jenkins Master/Agent topologies alongside Azure DevOps and GitLab CI. Authored highly reusable, parameterized Terraform modules and Ansible playbooks to deploy secured AKS clusters, Web Apps, Key Vaults, and Storage layers, allowing teams to request pre-configured environments self-service.",
    metrics: [
      "Increased deployment frequency by 5x through standardized pipeline templates.",
      "Reduced rollback duration from 25 minutes to under 90 seconds using blue-green release patterns.",
      "Eliminated over 90% of critical and high security vulnerabilities in production artifacts.",
      "Standardized self-service provisioning patterns adopted by 30+ enterprise application teams."
    ],
    learnings: [
      "Developer adoption of new GitOps tools scales exponentially when reusable templates are provided with pre-integrated security gating.",
      "Terraform state files must be stored in centralized remote backends with strict state-locking to prevent concurrent modifications during team sprints."
    ]
  }
};

export default function ProjectPage() {
  const params = useParams();
  const slug = params.slug as string;
  const project = projectsDb[slug];

  if (!project) {
    return (
      <div className="flex flex-col min-h-screen bg-brand-canvas text-slate-100">
        <Header />
        <main className="flex-1 flex flex-col items-center justify-center p-6 text-center">
          <AlertTriangle className="h-12 w-12 text-neon-red mb-4" />
          <h1 className="text-xl font-mono text-neon-red font-bold">SEV-4 STATUS: PROJECT_NOT_FOUND</h1>
          <p className="text-sm text-slate-400 mt-2 font-mono">The requested project log path does not exist in our system database.</p>
          <Link href="/" className="mt-6 flex items-center space-x-2 text-xs font-mono text-neon-blue hover:underline">
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>cd ..</span>
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-brand-canvas text-slate-100 selection:bg-neon-blue selection:text-brand-canvas">
      <Header />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Back Button */}
        <Link
          href="/"
          className="inline-flex items-center space-x-1.5 text-xs font-mono text-slate-400 hover:text-neon-blue transition-colors group"
        >
          <ArrowLeft className="h-3.5 w-3.5 group-hover:-translate-x-0.5 transition-transform" />
          <span>cd ..</span>
        </Link>

        {/* Post-Mortem Header */}
        <div className="border border-slate-800 bg-brand-terminal rounded-lg p-6 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1.5 h-full bg-neon-red"></div>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-slate-900 pb-4 mb-4 gap-y-3">
            <div className="space-y-1">
              <span className="text-[10px] font-mono text-neon-red bg-neon-red/5 px-2 py-0.5 rounded border border-neon-red/20 uppercase tracking-widest font-bold">
                {project.severity}
              </span>
              <h1 className="text-xl sm:text-2xl font-bold font-sans tracking-tight text-slate-100 pt-1">
                {project.title}
              </h1>
              <p className="text-xs font-mono text-slate-400">
                Client: {project.client} | Timeline: {project.timeline}
              </p>
            </div>
          </div>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-xs font-mono text-slate-400 pt-1">
            <div>
              <span className="text-slate-500 font-bold">INCIDENT_COMMANDER:</span>
              <p className="text-slate-200 mt-0.5">{project.role}</p>
            </div>
            <div>
              <span className="text-slate-500 font-bold">INFRA_ORCHESTRATION:</span>
              <div className="flex flex-wrap gap-1 mt-1">
                {project.technologies.slice(0, 3).map((tech, idx) => (
                  <span key={idx} className="bg-brand-surface px-1.5 py-0.5 rounded text-[10px] text-neon-blue border border-slate-800">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <span className="text-slate-500 font-bold">STATUS_REPORTER:</span>
              <p className="text-neon-green mt-0.5">● SYSTEM_VERIFIED (100% SUCCESS)</p>
            </div>
          </div>
        </div>

        {/* Section 1: The Mission & Scale */}
        <div className="bg-brand-surface border border-slate-800 rounded-lg p-6 space-y-4">
          <div className="flex items-center space-x-2 border-b border-slate-900 pb-3">
            <Terminal className="h-4 w-4 text-neon-blue" />
            <h2 className="font-mono text-xs uppercase tracking-widest text-slate-300">
              1.0_THE_MISSION_&_SCALE
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-mono text-xs leading-relaxed">
            <div className="md:col-span-2 space-y-3">
              <span className="text-slate-500 font-bold">OBJECTIVE:</span>
              <p className="text-slate-300 font-sans text-sm">{project.mission}</p>
            </div>
            <div className="bg-brand-canvas/60 border border-slate-850 rounded p-4 space-y-2">
              <span className="text-slate-500 font-bold block">SCALE_METADATA:</span>
              <p className="text-slate-300 font-sans text-xs">{project.scale}</p>
            </div>
          </div>
        </div>

        {/* Section 2: Before vs. After Matrix */}
        <div className="bg-brand-surface border border-slate-800 rounded-lg p-6 space-y-4">
          <div className="flex items-center space-x-2 border-b border-slate-900 pb-3">
            <ShieldCheck className="h-4 w-4 text-neon-green" />
            <h2 className="font-mono text-xs uppercase tracking-widest text-slate-300">
              2.0_BEFORE_VS_AFTER_METRIC_MATRIX
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full font-mono text-xs text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-850 text-slate-500">
                  <th className="py-2.5 font-bold">PARAMETER</th>
                  <th className="py-2.5 font-bold text-neon-red">LEGACY STATE (BEFORE)</th>
                  <th className="py-2.5 font-bold text-neon-green">MODERN SOLUTIONS (AFTER)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-900">
                {project.before.map((item, idx) => (
                  <tr key={idx} className="hover:bg-brand-canvas/30 transition-colors">
                    <td className="py-3 font-semibold text-slate-300">{item.param}</td>
                    <td className="py-3 text-slate-400 flex items-start space-x-1">
                      <span className="text-neon-red font-bold shrink-0">&#10007;</span>
                      <span>{item.val}</span>
                    </td>
                    <td className="py-3 text-slate-200">
                      <div className="flex items-start space-x-1">
                        <span className="text-neon-green font-bold shrink-0">&#10003;</span>
                        <span>{project.after[idx]?.val}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Section 3: Architectural Design Deep-Dive */}
        <div className="bg-brand-surface border border-slate-800 rounded-lg p-6 space-y-4">
          <div className="flex items-center space-x-2 border-b border-slate-900 pb-3">
            <FileCode className="h-4 w-4 text-neon-purple" />
            <h2 className="font-mono text-xs uppercase tracking-widest text-slate-300">
              3.0_SYSTEM_ARCHITECTURE_REMEDIATION_PLAN
            </h2>
          </div>
          <div className="space-y-4 font-sans text-sm leading-relaxed text-slate-300">
            <p>{project.architectureSummary}</p>

            {/* Simulated Architectural Block */}
            <div className="bg-brand-terminal border border-slate-850 rounded p-4 font-mono text-xs space-y-1 overflow-x-auto leading-relaxed text-slate-400">
              <span className="text-slate-500 font-bold block mb-2">{"// DECLARATIVE WORKLOAD CONFIGURATION OVERVIEW"}</span>
              <div>
                <span className="text-neon-blue">apiVersion:</span> apps/v1
              </div>
              <div>
                <span className="text-neon-blue">kind:</span> Deployment
              </div>
              <div>
                <span className="text-neon-blue">metadata:</span>
              </div>
              <div className="pl-4">
                <span className="text-neon-blue">name:</span> microservice-pod-node
              </div>
              <div className="pl-4">
                <span className="text-neon-blue">annotations:</span>
              </div>
              <div className="pl-8 text-slate-500">
                azure.workload.identity/use: <span className="text-neon-green">&quot;true&quot;</span>
              </div>
              <div>
                <span className="text-neon-blue">spec:</span>
              </div>
              <div className="pl-4">
                <span className="text-neon-blue">replicas:</span> 3 <span className="text-slate-500"># Managed dynamically via KEDA scaled-objects</span>
              </div>
              <div className="pl-4">
                <span className="text-neon-blue">template:</span>
              </div>
              <div className="pl-8">
                <span className="text-neon-blue">spec:</span>
              </div>
              <div className="pl-12">
                <span className="text-neon-blue">serviceAccountName:</span> oidc-federated-sa
              </div>
            </div>
          </div>
        </div>

        {/* Section 4: Hard Metrics & Learnings */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Metrics */}
          <div className="bg-brand-surface border border-slate-800 rounded-lg p-6 space-y-4">
            <div className="flex items-center space-x-2 border-b border-slate-900 pb-3">
              <CheckCircle2 className="h-4 w-4 text-neon-green" />
              <h2 className="font-mono text-xs uppercase tracking-widest text-slate-300">
                4.1_VERIFIED_PRODUCTION_IMPACT
              </h2>
            </div>
            <ul className="space-y-3 font-mono text-xs text-slate-300 leading-relaxed">
              {project.metrics.map((metric, idx) => (
                <li key={idx} className="flex items-start space-x-2">
                  <span className="text-neon-green font-bold shrink-0">&#8250;</span>
                  <span>{metric}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Learnings */}
          <div className="bg-brand-surface border border-slate-800 rounded-lg p-6 space-y-4">
            <div className="flex items-center space-x-2 border-b border-slate-900 pb-3">
              <Terminal className="h-4 w-4 text-neon-amber" />
              <h2 className="font-mono text-xs uppercase tracking-widest text-slate-300">
                4.2_BLAMELESS_LEARNINGS_&_INSIGHTS
              </h2>
            </div>
            <ul className="space-y-3 font-mono text-xs text-slate-300 leading-relaxed">
              {project.learnings.map((learning, idx) => (
                <li key={idx} className="flex items-start space-x-2">
                  <span className="text-neon-amber font-bold shrink-0">&#8250;</span>
                  <span>{learning}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

      </main>

      <Footer />
    </div>
  );
}
