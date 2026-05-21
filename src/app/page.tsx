import Header from "@/components/Header";
import Footer from "@/components/Footer";
import TerminalHero from "@/components/TerminalHero";
import PipelineStatus from "@/components/PipelineStatus";
import KpiDashboard from "@/components/KpiDashboard";
import TechStackRadar from "@/components/TechStackRadar";
import ProfileCard from "@/components/ProfileCard";
import Link from "next/link";
import { FolderGit2, ArrowUpRight } from "lucide-react";

interface ProjectMeta {
  title: string;
  client: string;
  severity: string;
  impact: string;
  tech: string[];
  slug: string;
  summary: string;
}

export default function Home() {
  const projects: ProjectMeta[] = [
    {
      title: "SecOps Modernization & Federated Identity Migration",
      client: "Morgan Stanley (Eaton Vance Engagement)",
      severity: "SEV-0 LEGACY RISK (MITIGATED)",
      impact: "Eliminated 300+ service principals; 88% reduction in critical CVEs; audit-ready.",
      tech: ["AKS", "GitHub Actions", "Terraform", "JFrog Artifactory", "OPA", "OIDC"],
      slug: "morgan-stanley-secops",
      summary: "Led the migration of AWS legacy assets to AKS multi-region clusters, implementing OIDC identity federation, HashiCorp Vault, and automated SCA/SAST pipeline quality gates.",
    },
    {
      title: "Enterprise Data Platform & Event-Driven Scaling",
      client: "T-Mobile",
      severity: "SEV-1 PERFORMANCE SCALE (RESOLVED)",
      impact: "Reduced compute costs by 27%; sub-3% pipeline change failure rate; halved MTTR.",
      tech: ["Kubernetes", "Helm", "GitLab CI", "Azure Databricks", "KEDA", "Apigee"],
      slug: "t-mobile-aks",
      summary: "Containerized 40+ Java/Python legacy applications and automated Azure Data Factory orchestration pipelines, introducing horizontal event-driven pod scaling via KEDA.",
    },
    {
      title: "GitOps Continuous Delivery & Cloud-Native Migration",
      client: "Northwestern Mutual",
      severity: "SEV-2 ARCHITECTURE DRIFT (RESOLVED)",
      impact: "Deployment frequency increased by 5x; automated rollbacks under 90 seconds.",
      tech: ["Jenkins", "Azure DevOps", "GitLab CI", "Terraform", "Ansible Tower", "Splunk"],
      slug: "northwestern-mutual-gitops",
      summary: "Designed Jenkins master/agent pipelines and Ansible configuration templates, standardizing environment provisioning for over 30+ distributed application engineering teams.",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-brand-canvas text-slate-100 selection:bg-neon-blue selection:text-brand-canvas">
      {/* Header Navigation */}
      <Header />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        
        {/* Row 1: Dashboard Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-slate-900 pb-5">
          <div>
            <h1 className="text-2xl font-bold font-sans tracking-tight text-slate-100 flex items-center">
              SRE_DASHBOARD / CONSOLE
            </h1>
            <p className="text-xs font-mono text-slate-400 mt-1">
              Active Session: SECURE_SSH // operator: sachin.patel@infra-node
            </p>
          </div>
          <div className="mt-3 sm:mt-0 font-mono text-xs text-slate-400 bg-brand-surface border border-slate-800 rounded px-3 py-1.5 flex items-center space-x-2">
            <span className="h-2 w-2 rounded-full bg-neon-green animate-pulse"></span>
            <span>Cluster Connection: SECURE (100% OK)</span>
          </div>
        </div>

        {/* Row 2: Terminal Hero & Pipeline Status (Bento Grid Part 1) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 w-full">
            <TerminalHero />
          </div>
          <div className="lg:col-span-4 w-full">
            <PipelineStatus />
          </div>
        </div>

        {/* Row 3: KPIs Dashboard (Bento Grid Part 2) */}
        <div className="w-full">
          <KpiDashboard />
        </div>

        {/* Row 4: Tech Stack Radar & ProfileCard (Bento Grid Part 3) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 w-full">
            <TechStackRadar />
          </div>
          <div className="lg:col-span-4 w-full">
            <ProfileCard />
          </div>
        </div>

        {/* Row 5: Production Case Studies / Post-Mortems */}
        <div className="space-y-6 pt-6 border-t border-slate-900">
          <div className="flex items-center space-x-2">
            <FolderGit2 className="h-5 w-5 text-neon-blue" />
            <h3 className="font-mono text-xs uppercase tracking-widest text-slate-400">
              PRODUCTION_POST_MORTEMS / CASE_STUDIES
            </h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {projects.map((project, idx) => (
              <div
                key={idx}
                className="bg-brand-surface border border-slate-800 hover:border-slate-700 rounded-lg p-5 flex flex-col justify-between hover:shadow-glow transition-all duration-300"
              >
                {/* Header */}
                <div className="space-y-2 mb-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono text-slate-500 uppercase">
                      {project.client}
                    </span>
                    <span
                      className={`text-[9px] font-mono px-2 py-0.5 rounded border ${
                        project.slug === "morgan-stanley-secops"
                          ? "bg-neon-red/5 text-neon-red border-neon-red/20 shadow-glow-red"
                          : project.slug === "t-mobile-aks"
                          ? "bg-neon-amber/5 text-neon-amber border-neon-amber/20 shadow-glow-amber"
                          : "bg-neon-blue/5 text-neon-blue border-neon-blue/20"
                      }`}
                    >
                      {project.severity}
                    </span>
                  </div>
                  <h4 className="text-base font-bold text-slate-100 leading-snug">
                    {project.title}
                  </h4>
                  <p className="text-xs text-slate-400 leading-relaxed line-clamp-3">
                    {project.summary}
                  </p>
                </div>

                {/* Tech Badges */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.tech.map((badge, bIdx) => (
                    <span
                      key={bIdx}
                      className="text-[10px] font-mono text-slate-400 bg-brand-canvas px-2 py-0.5 rounded border border-slate-900"
                    >
                      {badge}
                    </span>
                  ))}
                </div>

                {/* Action Link */}
                <Link
                  href={`/projects/${project.slug}`}
                  className="flex items-center justify-between border-t border-slate-900 pt-3 text-xs font-mono text-neon-blue hover:text-neon-green transition-colors group/link"
                >
                  <span>less /var/log/{project.slug}.log</span>
                  <ArrowUpRight className="h-3.5 w-3.5 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                </Link>
              </div>
            ))}
          </div>
        </div>

      </main>

      {/* Footer System Status Bar */}
      <Footer />
    </div>
  );
}
