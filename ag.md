# Project Specifications: SRE/DevOps Portfolio Dashboard

This document outlines the architecture, tech stack, directory structure, styling guidelines, and project specifications for Sachin Patel's SRE/DevOps Portfolio.

---

## 1. Tech Stack Overview
- **Framework**: Next.js 16.2.6 (using the App Router with Canary features)
- **UI Library**: React 19.2.4
- **Styling**: Tailwind CSS v4.0.0 (integrated via `@tailwindcss/postcss`)
- **Animation**: Framer Motion 12.40.0
- **Icons**: Lucide React 1.16.0
- **Language**: TypeScript (v5)

---

## 2. Directory Structure & Key Files
```text
Portfolio/
├── src/
│   ├── app/
│   │   ├── favicon.ico
│   │   ├── globals.css                # Custom Tailwind v4 theme, animations, & base styles
│   │   ├── layout.tsx                 # Root layout importing Inter & JetBrains Mono fonts
│   │   ├── page.tsx                   # Main SRE Dashboard page
│   │   └── projects/
│   │       └── [slug]/
│   │           └── page.tsx           # Dynamic case study detail/log terminal page
│   └── components/
│       ├── Header.tsx                 # Top navigation / SSH status header
│       ├── Footer.tsx                 # Bottom system status bar
│       ├── TerminalHero.tsx           # Interactive simulated SSH terminal console
│       ├── PipelineStatus.tsx         # CI/CD deployment pipeline visualizer
│       ├── KpiDashboard.tsx           # Observing statistics grid (MTTR, SLO, SLA, Cost)
│       ├── TechStackRadar.tsx         # Interactive skill categories
│       └── ProfileCard.tsx            # Operator profile detailing certifications & credentials
├── public/                            # Static assets
├── tsconfig.json                      # TypeScript Configuration
├── package.json                       # Dependency tree & scripts
├── next.config.ts                     # Next.js configurations
└── eslint.config.mjs                  # Linting setup
```

---

## 3. Core Theme & Design System
Colors and design variables are declared inside [globals.css](file:///C:/Users/15613/Desktop/Portfolio/src/app/globals.css) within Tailwind's `@theme` directive:

### Color Palette
- **Canvas (`--color-brand-canvas`)**: `#090d16` (Deep space dark)
- **Surface (`--color-brand-surface`)**: `#0f172a` (Card backgrounds)
- **Elevated (`--color-brand-elevated`)**: `#1e293b` (Higher contrast elements)
- **Terminal (`--color-brand-terminal`)**: `#05070c` (True dark console background)
- **Neon Accents**:
  - Green (`--color-neon-green`): `#00ff87`
  - Amber (`--color-neon-amber`): `#ffb300`
  - Blue (`--color-neon-blue`): `#00d2ff`
  - Red (`--color-neon-red`): `#ff3366`
  - Purple (`--color-neon-purple`): `#bd00ff`

### Typography
- **Sans-serif**: Inter (mapped via CSS variable `--font-inter`)
- **Monospace**: JetBrains Mono (mapped via CSS variable `--font-jetbrains-mono`)

### Observability Aesthetics & Animations
- **CRT Scanline Effect (`.terminal-crt`)**: Ambient retro CRT monitor scanline overlay.
- **Pulse Glow (`.pipeline-node-active`)**: Visual indicators for active nodes.
- **Blinking Cursor (`.cursor-blink`)**: Active CLI cursor blink.
- **Custom Scrollbar**: Subtle dark scrollbar turning neon blue upon hover.

---

## 4. How to Run Locally
Ensure dependencies are installed, then run the development script:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) inside your web browser.
