"use client";

import React from "react";
import { Terminal, Github, ArrowRight, Command, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

interface NavbarProps {
  onOpenCommandPalette: () => void;
}

export function Navbar({ onOpenCommandPalette }: NavbarProps) {
  const scrollToSandbox = () => {
    const el = document.getElementById("sandbox");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#18181b] bg-[#09090b]/85 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Monogram */}
        <div className="flex items-center gap-3">
          <a
            href="#"
            className="group flex items-center gap-2 font-mono text-sm font-semibold tracking-tight text-[#fafafa] transition-opacity hover:opacity-90"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-md border border-[#27272a] bg-[#18181b] text-[#fafafa] transition-colors group-hover:border-[#3f3f46]">
              <Terminal className="h-3.5 w-3.5 text-[#10b981]" />
            </span>
            <span className="text-[#fafafa]">
              Trace<span className="text-[#a1a1aa]">Layer</span>
            </span>
            <span className="ml-1 rounded border border-[#27272a] bg-[#09090b] px-1.5 py-0.5 text-[10px] uppercase font-mono text-[#a1a1aa]">
              v1.4.2
            </span>
          </a>

          {/* Operational Status Badge */}
          <div className="hidden items-center gap-2 rounded-full border border-[#18181b] bg-[#18181b]/50 px-2.5 py-1 text-xs font-mono text-[#a1a1aa] md:flex">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#10b981] opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#10b981]"></span>
            </span>
            <span>All 14 edge nodes operational</span>
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* Cmd + K Trigger Button */}
          <button
            onClick={onOpenCommandPalette}
            type="button"
            className="flex items-center gap-1.5 rounded-md border border-[#27272a] bg-[#18181b]/60 px-2.5 py-1 text-xs font-mono text-[#a1a1aa] transition-colors hover:border-[#3f3f46] hover:bg-[#18181b] hover:text-[#fafafa]"
            aria-label="Open command palette"
          >
            <Command className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Cmd+K</span>
          </button>

          {/* GitHub Repo Link */}
          <a
            href="https://github.com/utkarshsxn12/tracelayer-web"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 rounded-md border border-[#27272a] bg-[#18181b]/60 px-2.5 py-1 text-xs font-mono text-[#a1a1aa] transition-colors hover:border-[#3f3f46] hover:bg-[#18181b] hover:text-[#fafafa]"
            title="GitHub Repository"
          >
            <Github className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">GitHub</span>
          </a>

          {/* Primary CTA */}
          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={scrollToSandbox}
            className="flex items-center gap-1.5 rounded-md border border-[#fafafa] bg-[#fafafa] px-3 py-1 text-xs font-mono font-medium text-[#09090b] transition-all hover:bg-[#e4e4e7]"
          >
            <span>[ Launch Sandbox ]</span>
            <ArrowRight className="h-3 w-3" />
          </motion.button>
        </div>
      </div>
    </header>
  );
}
