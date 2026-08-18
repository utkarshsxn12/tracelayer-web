"use client";

import React from "react";
import { Terminal, ShieldCheck, Globe, ArrowUpRight } from "lucide-react";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-[#18181b] bg-[#09090b] text-[#a1a1aa] font-mono text-xs">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand & Monogram */}
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2 text-[#fafafa] font-semibold">
              <span className="flex h-6 w-6 items-center justify-center rounded border border-[#27272a] bg-[#18181b]">
                <Terminal className="h-3.5 w-3.5 text-[#10b981]" />
              </span>
              <span>TraceLayer</span>
              <span className="rounded border border-[#27272a] bg-[#09090b] px-1.5 py-0.5 text-[10px] text-[#71717a]">
                v1.4.2
              </span>
            </div>
            <p className="text-xs text-[#a1a1aa] max-w-md leading-relaxed font-sans">
              Instant Edge API & Webhook Observability Tool. Inspect payloads, replay dropped events with original HMAC signatures, and eliminate silent schema drift.
            </p>
            <div className="flex items-center gap-3 pt-2 text-[11px] text-[#71717a]">
              <span className="flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-[#10b981]" />
                All Systems Operational
              </span>
              <span>•</span>
              <span>Zero SDK Lock-In</span>
            </div>
          </div>

          {/* Column 1: Core Tech */}
          <div>
            <h4 className="font-bold text-[#fafafa] uppercase tracking-wider text-[11px] mb-3">
              Platform
            </h4>
            <ul className="space-y-2 text-[#a1a1aa]">
              <li>
                <a href="#sandbox" className="hover:text-[#fafafa] transition-colors">
                  Webhook Inspector
                </a>
              </li>
              <li>
                <a href="#sandbox" className="hover:text-[#fafafa] transition-colors">
                  Schema Drift Engine
                </a>
              </li>
              <li>
                <a href="#sandbox" className="hover:text-[#fafafa] transition-colors">
                  Deterministic Replay
                </a>
              </li>
              <li>
                <a href="#sandbox" className="hover:text-[#fafafa] transition-colors">
                  Edge Network Map
                </a>
              </li>
            </ul>
          </div>

          {/* Column 2: Developers */}
          <div>
            <h4 className="font-bold text-[#fafafa] uppercase tracking-wider text-[11px] mb-3">
              Developers
            </h4>
            <ul className="space-y-2 text-[#a1a1aa]">
              <li>
                <a
                  href="https://github.com/utkarshsxn12/tracelayer-web"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#fafafa] transition-colors inline-flex items-center gap-1"
                >
                  <span>GitHub Repository</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </li>
              <li>
                <a
                  href="#sandbox"
                  className="hover:text-[#fafafa] transition-colors"
                >
                  cURL Ingestion API
                </a>
              </li>
              <li>
                <a
                  href="#sandbox"
                  className="hover:text-[#fafafa] transition-colors"
                >
                  Next.js Middleware
                </a>
              </li>
              <li>
                <a
                  href="#sandbox"
                  className="hover:text-[#fafafa] transition-colors"
                >
                  Cloudflare Worker
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between border-t border-[#18181b] pt-6 gap-4 text-[11px] text-[#71717a]">
          <div>
            © {new Date().getFullYear()} TraceLayer Inc. Built for high-stakes edge API observability.
          </div>
          <button
            onClick={scrollToTop}
            className="hover:text-[#fafafa] transition-colors"
          >
            [ Back to Top ↑ ]
          </button>
        </div>
      </div>
    </footer>
  );
}
