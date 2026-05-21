"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Zap, Activity, PiggyBank } from "lucide-react";

interface KpiItem {
  label: string;
  metric: string;
  sub: string;
  icon: React.ComponentType<{ className?: string }>;
  colorClass: string;
  glowClass: string;
  progress: number;
}

export default function KpiDashboard() {
  const kpis: KpiItem[] = [
    {
      label: "Platform Availability (SLA)",
      metric: "99.99%",
      sub: "Target: 99.9% | Actual: 99.992%",
      icon: Activity,
      colorClass: "text-neon-green",
      glowClass: "group-hover:shadow-glow-green",
      progress: 99.99,
    },
    {
      label: "Environment Provisioning",
      metric: "< 4 Hrs",
      sub: "Legacy: 3 Weeks | -95% Cycle Time",
      icon: Zap,
      colorClass: "text-neon-blue",
      glowClass: "group-hover:shadow-glow",
      progress: 95,
    },
    {
      label: "Platform Cost Reduction",
      metric: "27%",
      sub: "AKS Autoscaling, Spot & FinOps",
      icon: PiggyBank,
      colorClass: "text-neon-amber",
      glowClass: "group-hover:shadow-glow-amber",
      progress: 27,
    },
    {
      label: "SecOps Vulnerability Block",
      metric: "88%",
      sub: "1.5k+ Vulnerabilities Blocked at SDLC",
      icon: ShieldCheck,
      colorClass: "text-neon-red",
      glowClass: "group-hover:shadow-glow-red",
      progress: 88,
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full"
    >
      {kpis.map((kpi, idx) => (
        <motion.div
          key={idx}
          variants={cardVariants}
          className={`group relative bg-brand-surface border border-slate-800 rounded-lg p-5 hover:border-slate-700 transition-all ${kpi.glowClass}`}
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-mono text-slate-500 uppercase tracking-wider">
              {kpi.label}
            </span>
            <kpi.icon className={`h-5 w-5 ${kpi.colorClass}`} />
          </div>

          {/* Metric */}
          <div className="flex flex-col mb-4">
            <span className="text-3xl font-bold font-mono tracking-tight text-slate-100">
              {kpi.metric}
            </span>
            <span className="text-xs text-slate-400 mt-1 font-mono">{kpi.sub}</span>
          </div>

          {/* SRE Progress Micro-Bar */}
          <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${kpi.progress}%` }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.2 }}
              className={`h-full rounded-full ${
                kpi.colorClass === "text-neon-green"
                  ? "bg-neon-green"
                  : kpi.colorClass === "text-neon-blue"
                  ? "bg-neon-blue"
                  : kpi.colorClass === "text-neon-amber"
                  ? "bg-neon-amber"
                  : "bg-neon-red"
              }`}
            ></motion.div>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
}
