"use client";

import React from "react";
import { Terminal, ArrowRight, Command, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}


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
            <GithubIcon className="h-3.5 w-3.5" />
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
