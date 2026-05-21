"use client";

import { useEffect, useState } from "react";
import { Cpu, Globe, GitBranch } from "lucide-react";

export default function Footer() {
  const [buildTime, setBuildTime] = useState("");

  useEffect(() => {
    // Generate build time client-side if env is missing, otherwise use build time
    const time = process.env.NEXT_PUBLIC_BUILD_TIME || new Date().toISOString().split("T")[0];
    const timer = setTimeout(() => {
      setBuildTime(time);
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  const commitSha = process.env.NEXT_PUBLIC_COMMIT_SHA || "8f7a9d2";
  const gitBranch = process.env.NEXT_PUBLIC_BRANCH_NAME || "main";
  const environment = process.env.NODE_ENV || "production";

  return (
    <footer className="border-t border-slate-800 bg-brand-terminal text-slate-400 font-mono text-xs py-6 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
          
          {/* SRE Status Bar */}
          <div className="flex items-center space-x-2 justify-center md:justify-start">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon-green opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-neon-green"></span>
            </span>
            <span className="text-slate-300 font-bold">SYSTEM STATUS:</span>
            <span className="text-neon-green uppercase tracking-wider">ONLINE</span>
            <span className="text-slate-600">|</span>
            <span className="text-slate-500">Latency: 12ms</span>
          </div>

          {/* DevOps Pipeline Metadata */}
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[11px] text-slate-500">
            <span className="flex items-center space-x-1">
              <GitBranch className="h-3.5 w-3.5 text-neon-blue" />
              <span>{gitBranch}</span>
            </span>
            <span>@</span>
            <span className="hover:text-neon-blue transition-colors">
              <a
                href={`https://github.com/sachinpatel/portfolio/commit/${commitSha}`}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-slate-700 hover:decoration-neon-blue"
              >
                git:{commitSha}
              </a>
            </span>
            <span>|</span>
            <span className="flex items-center space-x-1">
              <Cpu className="h-3.5 w-3.5 text-neon-amber" />
              <span>env:{environment}</span>
            </span>
          </div>

          {/* Build Info */}
          <div className="flex items-center justify-center md:justify-end space-x-2 text-right text-[11px] text-slate-500">
            <Globe className="h-3.5 w-3.5 text-neon-purple" />
            <span>Built: {buildTime}</span>
            <span>|</span>
            <span>Region: us-east-1</span>
          </div>

        </div>
        
        <div className="mt-4 pt-4 border-t border-slate-900 text-center text-[10px] text-slate-600">
          &copy; {new Date().getFullYear()} Sachin Patel. Secured by OIDC & Policy-as-Code.
        </div>
      </div>
    </footer>
  );
}
