"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Copy,
  Check,
  Zap,
  ShieldCheck,
  Clock,
  Layers,
  Globe,
  Radio,
} from "lucide-react";

export function Hero() {
  const [copied, setCopied] = useState(false);
  const curlCommand = `curl -X POST https://edge.tracelayer.dev/v1/ingest \\
  -H "X-TraceLayer-Key: tl_live_8f92k0" \\
  -H "Content-Type: application/json" \\
  -d '{"event":"checkout.completed","amount":9900}'`;

  const copyCurl = () => {
    navigator.clipboard.writeText(curlCommand);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const scrollToSandbox = () => {
    const el = document.getElementById("sandbox");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const edgeRegions = [
    { code: "IAD1", name: "US East (N. Virginia)", ping: "2.1ms", status: "optimal" },
    { code: "SFO1", name: "US West (Oregon)", ping: "3.4ms", status: "optimal" },
    { code: "LHR1", name: "Europe (London)", ping: "4.8ms", status: "optimal" },
    { code: "FRA1", name: "Europe (Frankfurt)", ping: "5.1ms", status: "optimal" },
    { code: "SIN1", name: "Asia (Singapore)", ping: "12.2ms", status: "optimal" },
  ];

  return (
    <section className="relative overflow-hidden border-b border-[#18181b] bg-[#09090b] py-16 sm:py-24 lg:py-28 bg-grid-pattern">
      {/* Radial Gradient Vignette overlay for visual depth */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-[#09090b]/60 to-[#09090b]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          {/* Top Badge */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2 rounded-full border border-[#27272a] bg-[#18181b]/80 px-3 py-1 text-xs font-mono text-[#a1a1aa]"
          >
            <Radio className="h-3.5 w-3.5 text-[#10b981] animate-pulse" />
            <span className="text-[#fafafa] font-semibold">Zero SDK Lock-In</span>
            <span className="text-[#3f3f46]">|</span>
            <span>Sub-5ms Edge Ingestion Proxy</span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 font-sans text-3xl font-extrabold tracking-tight text-[#fafafa] sm:text-5xl sm:leading-[1.15]"
          >
            Debug webhooks and API payloads{" "}
            <span className="block text-[#a1a1aa] font-mono text-2xl sm:text-4xl mt-2 font-normal">
              before your users notice.
            </span>
          </motion.h1>

          {/* Sub-copy */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 text-base text-[#a1a1aa] sm:text-lg sm:leading-relaxed max-w-2xl mx-auto"
          >
            Inspect HTTP headers, replay dropped webhooks with preserved signatures, and benchmark edge latency in real time. Built for production engineers who demand zero marketing fluff.
          </motion.p>

          {/* Primary CTA & cURL Quick Bar */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <button
              onClick={scrollToSandbox}
              type="button"
              className="group relative inline-flex w-full items-center justify-center gap-2 rounded-md border border-[#fafafa] bg-[#fafafa] px-6 py-3 text-sm font-mono font-semibold text-[#09090b] transition-all hover:bg-[#e4e4e7] sm:w-auto shadow-sm"
            >
              <span>[ Try Live Sandbox -&gt; ]</span>
            </button>

            <a
              href="https://github.com/utkarshsxn12/tracelayer-web"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-[#27272a] bg-[#18181b] px-5 py-3 text-sm font-mono text-[#fafafa] transition-colors hover:border-[#3f3f46] hover:bg-[#27272a] sm:w-auto"
            >
              <span>View Source Code</span>
            </a>
          </motion.div>

          {/* Quick cURL Bar */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 text-left max-w-2xl mx-auto rounded-lg border border-[#27272a] bg-[#09090b]/90 p-3 font-mono text-xs text-[#a1a1aa] shadow-xl"
          >
            <div className="flex items-center justify-between border-b border-[#18181b] pb-2 mb-2">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ef4444]/80 inline-block" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#f59e0b]/80 inline-block" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#10b981]/80 inline-block" />
                <span className="text-[11px] text-[#71717a] ml-1">cURL Ingestion Benchmark</span>
              </div>
              <button
                onClick={copyCurl}
                className="flex items-center gap-1 text-[11px] text-[#a1a1aa] hover:text-[#fafafa] transition-colors"
                title="Copy snippet"
              >
                {copied ? (
                  <>
                    <Check className="h-3 w-3 text-[#10b981]" />
                    <span className="text-[#10b981]">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
            <pre className="overflow-x-auto text-[#34d399] leading-relaxed select-all">
              {curlCommand}
            </pre>
          </motion.div>

          {/* Edge Latency Status Ticker */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-10 pt-8 border-t border-[#18181b]"
          >
            <div className="text-xs font-mono text-[#71717a] uppercase tracking-wider mb-4 flex items-center justify-center gap-2">
              <Globe className="h-3.5 w-3.5 text-[#3b82f6]" />
              <span>Real-Time Edge Network Node Latency</span>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 font-mono text-xs">
              {edgeRegions.map((r) => (
                <div
                  key={r.code}
                  className="flex items-center gap-1.5 rounded border border-[#18181b] bg-[#18181b]/40 px-2.5 py-1 text-[#a1a1aa]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#10b981]" />
                  <span className="font-semibold text-[#fafafa]">{r.code}</span>
                  <span className="text-[#71717a] text-[10px] hidden sm:inline">({r.name})</span>
                  <span className="text-[#10b981] font-mono">{r.ping}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
