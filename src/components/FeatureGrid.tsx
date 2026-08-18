"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  RotateCcw,
  Sliders,
  Zap,
  CheckCircle2,
  AlertTriangle,
  Clock,
  ShieldCheck,
  Code2,
  Terminal,
  Copy,
  Check,
  Cpu,
  Globe,
  ArrowRight,
} from "lucide-react";

export function FeatureGrid() {
  const [activeCodeTab, setActiveCodeTab] = useState<"nextjs" | "cloudflare" | "express" | "curl">("nextjs");
  const [copiedCode, setCopiedCode] = useState(false);

  // Interactive state for Card 1 mini demo
  const [card1Replaying, setCard1Replaying] = useState(false);
  const [card1Status, setCard1Status] = useState<"idle" | "replayed">("idle");

  // Interactive state for Card 2 mini demo
  const [card2DriftActive, setCard2DriftActive] = useState(true);

  // Interactive state for Card 3 mini demo
  const [card3Ping, setCard3Ping] = useState(3.4);

  const handleCard1Replay = () => {
    setCard1Replaying(true);
    setTimeout(() => {
      setCard1Replaying(false);
      setCard1Status("replayed");
    }, 400);
  };

  const codeSnippets = {
    nextjs: `// src/middleware.ts (Next.js 14/15 Drop-In Edge Interceptor)
import { NextResponse } from 'next/server';
import { withTraceLayer } from '@tracelayer/next';

export default withTraceLayer({
  apiKey: process.env.TRACELAYER_API_KEY!,
  sampleRate: 1.0, // 100% payload capture
  maskFields: ['credit_card', 'password', 'ssn'],
});

export className = {
  matcher: '/api/webhooks/:path*',
};`,

    cloudflare: `// src/worker.ts (Cloudflare Worker Drop-In Proxy)
import { TraceLayerWorker } from '@tracelayer/worker';

export default {
  async fetch(request, env, ctx): Promise<Response> {
    const tracer = new TraceLayerWorker({ apiKey: env.TRACELAYER_API_KEY });
    return tracer.intercept(request, async (req) => {
      // Forward to your origin backend with zero measurable overhead (<1ms)
      return await fetch(req);
    });
  },
};`,

    express: `// server.js (Node.js Express / Fastify Middleware)
const express = require('express');
const { traceLayerMiddleware } = require('@tracelayer/node');

const app = express();
app.use('/webhooks', traceLayerMiddleware({
  bufferSizeMb: 64,
  hmacHeader: 'x-hub-signature-256',
}));

app.post('/webhooks/stripe', (req, res) => {
  res.status(200).json({ received: true });
});`,

    curl: `# Direct Edge Proxy API Ingest
curl -X POST https://iad1.edge.tracelayer.dev/v1/intercept \\
  -H "X-TraceLayer-Key: tl_live_8f92k0" \\
  -H "X-Original-Signature: sha256=9f82ab4c..." \\
  -H "Content-Type: application/json" \\
  -d '{"event":"user.subscribed","tier":"enterprise"}'`,
  };

  const copyCode = () => {
    navigator.clipboard.writeText(codeSnippets[activeCodeTab]);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <section className="relative border-b border-[#18181b] bg-[#09090b] py-16 sm:py-24 bg-dot-pattern">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center mb-14">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#27272a] bg-[#18181b] px-3 py-1 text-xs font-mono text-[#a1a1aa] mb-4">
            <Cpu className="h-3.5 w-3.5 text-[#10b981]" />
            <span>Honest Engineering Architecture</span>
          </div>
          <h2 className="text-2xl font-bold tracking-tight font-sans text-[#fafafa] sm:text-4xl">
            Built for developers who value payload integrity over marketing hype.
          </h2>
          <p className="mt-3 text-sm font-mono text-[#a1a1aa]">
            No complex SDK setup required. Intercept HTTP requests at the edge, verify HMAC signatures in 0ms, and replay payloads deterministically.
          </p>
        </div>

        {/* 3 Core Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {/* Card 1: Deterministic Replays */}
          <div className="rounded-xl border border-[#27272a] bg-[#09090b] p-6 flex flex-col justify-between hover:border-[#3f3f46] transition-all group">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#27272a] bg-[#18181b] text-[#3b82f6]">
                  <RotateCcw className="h-5 w-5" />
                </div>
                <span className="font-mono text-[10px] uppercase text-[#71717a] border border-[#18181b] bg-[#18181b]/50 px-2 py-0.5 rounded">
                  0ms HMAC Penalty
                </span>
              </div>
              <h3 className="text-lg font-bold font-sans text-[#fafafa] group-hover:text-[#3b82f6] transition-colors">
                Deterministic Replays
              </h3>
              <p className="mt-2 text-xs font-mono text-[#a1a1aa] leading-relaxed">
                Re-send dropped or failed webhooks with exact original HTTP headers, IP origins, and valid HMAC-SHA256 signatures. Never lose a Stripe event again.
              </p>
            </div>

            {/* Interactive Card Mini Demo */}
            <div className="mt-6 rounded-lg border border-[#18181b] bg-[#18181b]/40 p-3 font-mono text-xs">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] text-[#71717a]">Simulate Replay</span>
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded ${
                    card1Status === "replayed" ? "bg-[#10b981]/20 text-[#10b981]" : "bg-[#27272a] text-[#a1a1aa]"
                  }`}
                >
                  {card1Status === "replayed" ? "200 OK (Replayed)" : "500 Error"}
                </span>
              </div>
              <button
                onClick={handleCard1Replay}
                disabled={card1Replaying}
                className="w-full flex items-center justify-center gap-1.5 rounded border border-[#27272a] bg-[#09090b] py-1.5 text-xs text-[#fafafa] hover:border-[#3f3f46] transition-colors"
              >
                <RotateCcw className={`h-3 w-3 text-[#3b82f6] ${card1Replaying ? "animate-spin" : ""}`} />
                <span>{card1Replaying ? "Re-transmitting..." : "Re-Send Payload"}</span>
              </button>
            </div>
          </div>

          {/* Card 2: Schema Drift Detection */}
          <div className="rounded-xl border border-[#27272a] bg-[#09090b] p-6 flex flex-col justify-between hover:border-[#3f3f46] transition-all group">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#27272a] bg-[#18181b] text-[#f59e0b]">
                  <Sliders className="h-5 w-5" />
                </div>
                <span className="font-mono text-[10px] uppercase text-[#71717a] border border-[#18181b] bg-[#18181b]/50 px-2 py-0.5 rounded">
                  Real-time Alerts
                </span>
              </div>
              <h3 className="text-lg font-bold font-sans text-[#fafafa] group-hover:text-[#f59e0b] transition-colors">
                Schema Drift Detection
              </h3>
              <p className="mt-2 text-xs font-mono text-[#a1a1aa] leading-relaxed">
                Instant visual diff alerts when upstream API vendors silently drop required JSON keys or alter primitive data types during background API migrations.
              </p>
            </div>

            {/* Interactive Card Mini Demo */}
            <div className="mt-6 rounded-lg border border-[#18181b] bg-[#18181b]/40 p-3 font-mono text-xs">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] text-[#71717a]">Drift Alert Preview</span>
                <button
                  onClick={() => setCard2DriftActive(!card2DriftActive)}
                  className="text-[10px] text-[#f59e0b] underline hover:opacity-80"
                >
                  Toggle
                </button>
              </div>
              {card2DriftActive ? (
                <div className="rounded border border-[#f59e0b]/40 bg-[#f59e0b]/10 p-2 text-[11px] text-[#f59e0b]">
                  <div className="flex items-center gap-1.5 font-bold">
                    <AlertTriangle className="h-3 w-3 shrink-0" />
                    <span>[DRIFT] customer_email dropped</span>
                  </div>
                  <div className="text-[10px] text-[#a1a1aa] mt-1">Expected string, received undefined</div>
                </div>
              ) : (
                <div className="rounded border border-[#10b981]/40 bg-[#10b981]/10 p-2 text-[11px] text-[#10b981]">
                  <div className="flex items-center gap-1.5 font-bold">
                    <CheckCircle2 className="h-3 w-3 shrink-0" />
                    <span>[VALID] Payload matches schema</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Card 3: Sub-5ms Edge Interceptor */}
          <div className="rounded-xl border border-[#27272a] bg-[#09090b] p-6 flex flex-col justify-between hover:border-[#3f3f46] transition-all group">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#27272a] bg-[#18181b] text-[#10b981]">
                  <Zap className="h-5 w-5" />
                </div>
                <span className="font-mono text-[10px] uppercase text-[#71717a] border border-[#18181b] bg-[#18181b]/50 px-2 py-0.5 rounded">
                  Sub-5ms Latency
                </span>
              </div>
              <h3 className="text-lg font-bold font-sans text-[#fafafa] group-hover:text-[#10b981] transition-colors">
                Sub-5ms Edge Interceptor
              </h3>
              <p className="mt-2 text-xs font-mono text-[#a1a1aa] leading-relaxed">
                Lightweight proxy deployed across 14 global edge locations. Intercepts HTTP traffic with zero measurable overhead on production workloads.
              </p>
            </div>

            {/* Interactive Card Mini Demo */}
            <div className="mt-6 rounded-lg border border-[#18181b] bg-[#18181b]/40 p-3 font-mono text-xs">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[11px] text-[#71717a]">Live Edge Benchmark</span>
                <button
                  onClick={() => setCard3Ping(parseFloat((2.1 + Math.random() * 2).toFixed(1)))}
                  className="text-[10px] text-[#10b981] hover:underline"
                >
                  Re-ping
                </button>
              </div>
              <div className="flex items-center justify-between font-mono">
                <span className="text-[#a1a1aa] text-[11px]">Region: IAD1 (Virginia)</span>
                <span className="text-[#10b981] font-bold text-sm">{card3Ping}ms</span>
              </div>
            </div>
          </div>
        </div>

        {/* Integration Code Showcase */}
        <div className="rounded-xl border border-[#27272a] bg-[#09090b] p-6 shadow-xl">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#27272a] pb-4 mb-4">
            <div>
              <h3 className="text-lg font-bold font-sans text-[#fafafa] flex items-center gap-2">
                <Terminal className="h-4 w-4 text-[#10b981]" />
                Zero-Config Drop-In Integrations
              </h3>
              <p className="text-xs font-mono text-[#a1a1aa] mt-1">
                Add TraceLayer edge observability to any stack with 3 lines of code.
              </p>
            </div>

            {/* Code Language Switcher */}
            <div className="flex flex-wrap items-center gap-1 rounded-lg border border-[#27272a] bg-[#18181b] p-1 font-mono text-xs">
              <button
                onClick={() => setActiveCodeTab("nextjs")}
                className={`px-3 py-1 rounded transition-colors ${
                  activeCodeTab === "nextjs" ? "bg-[#09090b] text-[#fafafa] font-semibold border border-[#3f3f46]" : "text-[#a1a1aa]"
                }`}
              >
                Next.js App Router
              </button>
              <button
                onClick={() => setActiveCodeTab("cloudflare")}
                className={`px-3 py-1 rounded transition-colors ${
                  activeCodeTab === "cloudflare" ? "bg-[#09090b] text-[#fafafa] font-semibold border border-[#3f3f46]" : "text-[#a1a1aa]"
                }`}
              >
                Cloudflare Worker
              </button>
              <button
                onClick={() => setActiveCodeTab("express")}
                className={`px-3 py-1 rounded transition-colors ${
                  activeCodeTab === "express" ? "bg-[#09090b] text-[#fafafa] font-semibold border border-[#3f3f46]" : "text-[#a1a1aa]"
                }`}
              >
                Express / Node
              </button>
              <button
                onClick={() => setActiveCodeTab("curl")}
                className={`px-3 py-1 rounded transition-colors ${
                  activeCodeTab === "curl" ? "bg-[#09090b] text-[#fafafa] font-semibold border border-[#3f3f46]" : "text-[#a1a1aa]"
                }`}
              >
                cURL Direct API
              </button>
            </div>
          </div>

          {/* Code Viewer */}
          <div className="relative rounded-lg border border-[#18181b] bg-[#09090b] p-4 font-mono text-xs overflow-x-auto">
            <button
              onClick={copyCode}
              className="absolute top-3 right-3 flex items-center gap-1 rounded border border-[#27272a] bg-[#18181b] px-2.5 py-1 text-[11px] text-[#a1a1aa] hover:text-[#fafafa] hover:border-[#3f3f46] transition-colors"
            >
              {copiedCode ? <Check className="h-3 w-3 text-[#10b981]" /> : <Copy className="h-3 w-3" />}
              <span>{copiedCode ? "Copied" : "Copy Code"}</span>
            </button>

            <pre className="text-[#fafafa] leading-relaxed">
              {codeSnippets[activeCodeTab]}
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
