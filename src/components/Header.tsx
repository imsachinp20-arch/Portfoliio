"use client";

import Link from "next/link";
import { Terminal, FileText } from "lucide-react";

export default function Header() {
  return (
    <header className="border-b border-slate-800 bg-brand-canvas/90 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Terminal Logo */}
        <Link href="/" className="flex items-center space-x-2 group">
          <Terminal className="h-5 w-5 text-neon-blue group-hover:text-neon-green transition-colors" />
          <span className="font-mono text-sm sm:text-base font-bold text-slate-100 flex items-center">
            sachin<span className="text-neon-blue">@</span>infra-node
            <span className="text-slate-500 font-normal ml-0.5">:~$</span>
            <span className="w-2 h-4 bg-neon-green ml-1 animate-pulse"></span>
          </span>
        </Link>

        {/* Navigation & CTAs */}
        <nav className="flex items-center space-x-4 sm:space-x-6">
          <Link
            href="/"
            className="text-xs sm:text-sm font-mono text-slate-400 hover:text-neon-blue transition-colors"
          >
            ./dashboard
          </Link>
          
          {/* GitHub SVG */}
          <a
            href="https://github.com/sachinpatel"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-400 hover:text-slate-200 transition-colors p-1"
            title="GitHub"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4 sm:h-5 sm:w-5"
            >
              <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
              <path d="M9 18c-4.51 2-5-2-7-2" />
            </svg>
          </a>

          {/* LinkedIn SVG */}
          <a
            href="https://linkedin.com/in/sachinpatel"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-400 hover:text-slate-200 transition-colors p-1"
            title="LinkedIn"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4 sm:h-5 sm:w-5"
            >
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
              <rect width="4" height="12" x="2" y="9" />
              <circle cx="4" cy="4" r="2" />
            </svg>
          </a>

          <a
            href="/resume/Sachin_Patel_Senior_DevOps_Engineer_Resume.docx"
            download
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded border border-slate-700 bg-brand-surface text-xs sm:text-sm font-mono text-slate-200 hover:border-neon-green hover:text-neon-green transition-all shadow-glow hover:shadow-glow-green"
          >
            <FileText className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">cat resume.docx</span>
            <span className="inline sm:hidden">resume</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
