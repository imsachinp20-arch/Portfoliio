"use client";

import { MapPin, Mail, Phone, Calendar, Download, Shield } from "lucide-react";

export default function ProfileCard() {
  const handleDownload = () => {
    if (typeof window !== "undefined") {
      const link = document.createElement("a");
      link.href = "/resume/Sachin_Patel_Senior_DevOps_Engineer_Resume.docx";
      link.download = "Sachin_Patel_Senior_DevOps_Engineer_Resume.docx";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <div className="bg-brand-surface border border-slate-800 rounded-lg p-6 flex flex-col justify-between h-full">
      {/* Availability Status */}
      <div className="flex items-center space-x-2.5 bg-neon-green/5 border border-neon-green/10 rounded-full px-3 py-1.5 self-start mb-6">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon-green opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-neon-green"></span>
        </span>
        <span className="font-mono text-[10px] font-bold text-neon-green uppercase tracking-wider">
          Available for Contract & SRE Roles
        </span>
      </div>

      {/* Profile Details */}
      <div className="space-y-4">
        <div>
          <h2 className="text-xl font-extrabold text-slate-100 font-sans tracking-tight">
            Sachin Patel
          </h2>
          <p className="text-xs font-mono text-neon-blue mt-0.5">
            Senior DevOps & Infrastructure Engineer
          </p>
        </div>

        <p className="text-xs text-slate-400 font-mono leading-relaxed">
          14+ years experience architecting secure cloud landing zones, container platforms, and highly automated CI/CD pipelines.
        </p>

        {/* Info Grid */}
        <div className="space-y-2.5 pt-3 border-t border-slate-900 font-mono text-xs text-slate-400">
          <div className="flex items-center space-x-2.5">
            <MapPin className="h-3.5 w-3.5 text-slate-500" />
            <span>Royal Palm Beach, FL</span>
          </div>
          <div className="flex items-center space-x-2.5">
            <Mail className="h-3.5 w-3.5 text-slate-500" />
            <a href="mailto:sachin.patel@email.com" className="hover:text-neon-blue transition-colors">
              sachin.patel@email.com
            </a>
          </div>
          <div className="flex items-center space-x-2.5">
            <Phone className="h-3.5 w-3.5 text-slate-500" />
            <span>(404) 555-0142</span>
          </div>
          <div className="flex items-center space-x-2.5">
            <Shield className="h-3.5 w-3.5 text-slate-500" />
            <span>SOC 2, SOX, PCI-DSS Audit-Ready</span>
          </div>
        </div>
      </div>

      {/* Resume CTA */}
      <button
        onClick={handleDownload}
        className="w-full mt-6 flex items-center justify-center space-x-2 bg-slate-950 hover:bg-slate-900 border border-slate-800 hover:border-neon-green text-slate-100 hover:text-neon-green px-4 py-2.5 rounded font-mono text-xs transition-all shadow-glow hover:shadow-glow-green"
      >
        <Download className="h-3.5 w-3.5" />
        <span>cat resume_sachin.docx</span>
      </button>
    </div>
  );
}
