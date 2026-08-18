"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Play,
  RotateCcw,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Copy,
  Check,
  Code2,
  FileText,
  Clock,
  Zap,
  Sliders,
  Sparkles,
  Layers,
  ChevronRight,
  RefreshCw,
  Eye,
  Filter,
} from "lucide-react";

export interface MockRequest {
  id: string;
  method: "POST" | "GET" | "PUT";
  endpoint: string;
  category: "Stripe" | "GitHub" | "Clerk" | "TraceLayer Edge";
  timestamp: string;
  statusCode: number;
  statusText: string;
  latencyMs: number;
  size: string;
  ip: string;
  hmacVerified: boolean;
  headers: Record<string, string>;
  payload: Record<string, any>;
  driftPayload?: Record<string, any>;
  diffs?: {
    field: string;
    type: "missing" | "altered" | "added";
    expected?: string;
    received?: string;
    message: string;
  }[];
}

const mockRequests: MockRequest[] = [
  {
    id: "req_stripe_8f92",
    method: "POST",
    endpoint: "/v1/stripe.payment_failed",
    category: "Stripe",
    timestamp: "2026-08-19 00:16:42.102",
    statusCode: 500,
    statusText: "Internal Server Error",
    latencyMs: 38,
    size: "1.4 KB",
    ip: "54.187.22.109",
    hmacVerified: true,
    headers: {
      "content-type": "application/json",
      "stripe-signature": "t=1724016000,v1=9f82ab4c01d93ef872...",
      "x-tracelayer-edge-region": "iad1-virginia",
      "user-agent": "Stripe/1.0 (+https://stripe.com/docs/webhooks)",
    },
    payload: {
      id: "evt_3N8x7LK90aBxYz101",
      object: "event",
      api_version: "2023-10-16",
      created: 1724016000,
      data: {
        object: {
          id: "pi_3M8x7LK90aBxYz01",
          object: "payment_intent",
          amount: 9900,
          currency: "usd",
          customer: "cus_N8x7LK90aB",
          last_payment_error: {
            code: "card_declined",
            decline_code: "insufficient_funds",
            message: "Your card has insufficient funds.",
          },
          status: "requires_payment_method",
        },
      },
      type: "payment_intent.payment_failed",
    },
    driftPayload: {
      id: "evt_3N8x7LK90aBxYz101",
      object: "event",
      api_version: "2024-06-20", // Altered version
      created: 1724016000,
      data: {
        object: {
          id: "pi_3M8x7LK90aBxYz01",
          object: "payment_intent",
          amount: "9900", // Type altered to string!
          currency: "usd",
          // missing customer field!
          last_payment_error: {
            code: "card_declined",
            message: "Your card has insufficient funds.",
          },
          status: "requires_payment_method",
          payment_method_types_v2: ["card", "apple_pay"], // Added field
        },
      },
      type: "payment_intent.payment_failed",
    },
    diffs: [
      {
        field: "data.object.customer",
        type: "missing",
        expected: "string (e.g. cus_N8x7LK90aB)",
        message: "Required field 'customer' dropped upstream by Stripe v2024 migration",
      },
      {
        field: "data.object.amount",
        type: "altered",
        expected: "number (9900)",
        received: "string ('9900')",
        message: "Type drift detected: expected integer, received formatted string",
      },
      {
        field: "data.object.payment_method_types_v2",
        type: "added",
        received: "array",
        message: "Unannounced upstream field added in payload schema",
      },
    ],
  },
  {
    id: "req_github_4e11",
    method: "POST",
    endpoint: "/v1/github.push_event",
    category: "GitHub",
    timestamp: "2026-08-19 00:16:38.841",
    statusCode: 200,
    statusText: "OK",
    latencyMs: 18,
    size: "2.1 KB",
    ip: "140.82.115.8",
    hmacVerified: true,
    headers: {
      "content-type": "application/json",
      "x-github-event": "push",
      "x-hub-signature-256": "sha256=7a8b9c0d1e2f3a4b5c6d7e8f...",
      "x-tracelayer-edge-region": "sfo1-oregon",
    },
    payload: {
      ref: "refs/heads/main",
      before: "a1b2c3d4e5f67890123456789012345678901234",
      after: "f6e5d4c3b2a10987654321098765432109876543",
      repository: {
        id: 89012345,
        name: "tracelayer-web",
        full_name: "utkarshsxn12/tracelayer-web",
        private: true,
        owner: {
          login: "utkarshsxn12",
          type: "User",
        },
      },
      pusher: {
        name: "utkarshsxn12",
        email: "dev@tracelayer.dev",
      },
      commits: [
        {
          id: "f6e5d4c3b2a1",
          message: "feat(sandbox): build interactive live webhook/api inspector demo",
          timestamp: "2026-08-19T00:16:35Z",
        },
      ],
    },
    driftPayload: {
      ref: "refs/heads/main",
      before: "a1b2c3d4e5f67890123456789012345678901234",
      after: "f6e5d4c3b2a10987654321098765432109876543",
      repository: {
        id: 89012345,
        name: "tracelayer-web",
        full_name: "utkarshsxn12/tracelayer-web",
        // missing owner object
      },
      pusher: {
        name: "utkarshsxn12",
        email: null, // Altered type
      },
    },
    diffs: [
      {
        field: "repository.owner",
        type: "missing",
        expected: "object { login: string, type: string }",
        message: "Nested object 'owner' missing from push webhook signature",
      },
      {
        field: "pusher.email",
        type: "altered",
        expected: "string",
        received: "null",
        message: "Field mutated to null value",
      },
    ],
  },
  {
    id: "req_clerk_910c",
    method: "POST",
    endpoint: "/v1/clerk.user_created",
    category: "Clerk",
    timestamp: "2026-08-19 00:15:10.420",
    statusCode: 200,
    statusText: "OK",
    latencyMs: 24,
    size: "0.9 KB",
    ip: "34.200.12.99",
    hmacVerified: true,
    headers: {
      "content-type": "application/json",
      "svix-id": "msg_2N8x7LK90aBxYz101",
      "svix-signature": "v1,g3A4k5l6m7n8o9p0q1r2s3...",
      "x-tracelayer-edge-region": "lhr1-london",
    },
    payload: {
      data: {
        id: "user_2M8x7LK90aBxYz",
        first_name: "Alex",
        last_name: "Rivera",
        email_addresses: [
          {
            email_address: "alex@engineering.io",
            id: "idn_2M8x7LK90aB",
            verification: { status: "verified" },
          },
        ],
        primary_email_address_id: "idn_2M8x7LK90aB",
      },
      object: "event",
      type: "user.created",
    },
    driftPayload: {
      data: {
        id: "user_2M8x7LK90aBxYz",
        first_name: "Alex",
        last_name: "Rivera",
        email_addresses: [], // Empty array drift
        primary_email_address_id: null,
      },
      object: "event",
      type: "user.created",
    },
    diffs: [
      {
        field: "data.email_addresses[0]",
        type: "missing",
        expected: "object with email_address",
        message: "Email addresses array empty on user payload",
      },
    ],
  },
  {
    id: "req_edge_001a",
    method: "GET",
    endpoint: "/v2/edge.latency_check",
    category: "TraceLayer Edge",
    timestamp: "2026-08-19 00:16:44.000",
    statusCode: 200,
    statusText: "OK",
    latencyMs: 3.2,
    size: "0.3 KB",
    ip: "127.0.0.1 (Loopback)",
    hmacVerified: true,
    headers: {
      "content-type": "application/json",
      "x-tracelayer-edge-node": "iad1-edge-04.tracelayer.net",
      "x-[#09090b]-edge-status": "healthy",
      "x-response-time-us": "3200",
    },
    payload: {
      node: "iad1-edge-04",
      region: "us-east-1",
      latency_ms: 3.2,
      active_connections: 14209,
      memory_used_mb: 48.2,
      buffer_queue_depth: 0,
      edge_proxy_overhead_ms: 0.12,
    },
  },
];

export function InspectorDemo() {
  const [selectedReqId, setSelectedReqId] = useState<string>(mockRequests[0].id);
  const [isTriggering, setIsTriggering] = useState<boolean>(false);
  const [driftMode, setDriftMode] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<"payload" | "headers" | "diff">("payload");
  const [copied, setCopied] = useState<boolean>(false);
  const [replayedCount, setReplayedCount] = useState<number>(0);
  const [mobilePanel, setMobilePanel] = useState<"requests" | "payload" | "controls">("payload");
  const [replaySuccessToast, setReplaySuccessToast] = useState<string | null>(null);

  const currentReq = mockRequests.find((r) => r.id === selectedReqId) || mockRequests[0];

  const handleTriggerRequest = () => {
    setIsTriggering(true);
    setTimeout(() => {
      setIsTriggering(false);
    }, 450);
  };

  const handleReplay = () => {
    setIsTriggering(true);
    setReplayedCount((prev) => prev + 1);
    setTimeout(() => {
      setIsTriggering(false);
      setReplaySuccessToast(`Replayed ${currentReq.endpoint} with original HMAC signature!`);
      setTimeout(() => setReplaySuccessToast(null), 3000);
    }, 500);
  };

  const copyPayload = () => {
    const dataToCopy = driftMode && currentReq.driftPayload ? currentReq.driftPayload : currentReq.payload;
    navigator.clipboard.writeText(JSON.stringify(dataToCopy, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const displayedPayload = driftMode && currentReq.driftPayload ? currentReq.driftPayload : currentReq.payload;

  return (
    <section id="sandbox" className="relative border-b border-[#18181b] bg-[#09090b] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-10 text-center sm:text-left flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#18181b] pb-6">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#27272a] bg-[#18181b] px-3 py-1 text-xs font-mono text-[#a1a1aa] mb-3">
              <Sparkles className="h-3.5 w-3.5 text-[#3b82f6]" />
              <span className="text-[#fafafa] font-semibold">Interactive Sandbox</span>
              <span>— Real Product Demonstration</span>
            </div>
            <h2 className="text-2xl font-bold font-sans tracking-tight text-[#fafafa] sm:text-4xl">
              Live Webhook & API Payload Inspector
            </h2>
            <p className="mt-2 text-sm font-mono text-[#a1a1aa] max-w-2xl">
              Select an incoming payload, test deterministic replay with exact headers, or simulate schema drift to detect upstream breaking changes.
            </p>
          </div>

          <div className="flex items-center justify-center sm:justify-start gap-2 font-mono text-xs text-[#a1a1aa]">
            <span className="h-2 w-2 rounded-full bg-[#10b981] animate-ping" />
            <span>Trace Stream: <strong className="text-[#fafafa]">ACTIVE</strong></span>
          </div>
        </div>

        {/* Mobile Navigation Tabs */}
        <div className="flex rounded-lg border border-[#27272a] bg-[#18181b] p-1 mb-4 lg:hidden">
          <button
            onClick={() => setMobilePanel("requests")}
            className={`flex-1 py-1.5 text-xs font-mono text-center rounded-md transition-colors ${
              mobilePanel === "requests" ? "bg-[#09090b] text-[#fafafa] font-semibold border border-[#3f3f46]" : "text-[#a1a1aa]"
            }`}
          >
            Requests ({mockRequests.length})
          </button>
          <button
            onClick={() => setMobilePanel("payload")}
            className={`flex-1 py-1.5 text-xs font-mono text-center rounded-md transition-colors ${
              mobilePanel === "payload" ? "bg-[#09090b] text-[#fafafa] font-semibold border border-[#3f3f46]" : "text-[#a1a1aa]"
            }`}
          >
            Payload & Headers
          </button>
          <button
            onClick={() => setMobilePanel("controls")}
            className={`flex-1 py-1.5 text-xs font-mono text-center rounded-md transition-colors ${
              mobilePanel === "controls" ? "bg-[#09090b] text-[#fafafa] font-semibold border border-[#3f3f46]" : "text-[#a1a1aa]"
            }`}
          >
            Controls {driftMode && "• (Drift Active)"}
          </button>
        </div>

        {/* Main Inspector Container Box */}
        <div className="rounded-xl border border-[#27272a] bg-[#09090b] shadow-2xl overflow-hidden">
          {/* Top Inspector Window Bar */}
          <div className="flex items-center justify-between border-b border-[#27272a] bg-[#18181b]/80 px-4 py-2.5">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                <span className="h-3 w-3 rounded-full bg-[#ef4444]/80 inline-block" />
                <span className="h-3 w-3 rounded-full bg-[#f59e0b]/80 inline-block" />
                <span className="h-3 w-3 rounded-full bg-[#10b981]/80 inline-block" />
              </div>
              <div className="h-3 w-px bg-[#27272a]" />
              <span className="font-mono text-xs text-[#a1a1aa] truncate max-w-[200px] sm:max-w-md">
                tracelayer-inspector://edge-iad1/stream/{currentReq.id}
              </span>
            </div>

            <div className="flex items-center gap-3 font-mono text-xs">
              <span className="hidden sm:inline-block rounded border border-[#27272a] bg-[#09090b] px-2 py-0.5 text-[#71717a]">
                [IAD1 - Virginia]
              </span>
              <button
                onClick={handleTriggerRequest}
                disabled={isTriggering}
                className="flex items-center gap-1.5 rounded border border-[#10b981] bg-[#10b981]/10 px-2.5 py-1 text-[#10b981] hover:bg-[#10b981]/20 transition-colors font-medium text-xs"
              >
                <Play className={`h-3 w-3 ${isTriggering ? "animate-spin" : ""}`} />
                <span>{isTriggering ? "Sending..." : "Trigger Request"}</span>
              </button>
            </div>
          </div>

          {/* Toast Notification Popup */}
          <AnimatePresence>
            {replaySuccessToast && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="bg-[#10b981]/15 border-b border-[#10b981]/30 px-4 py-2 text-xs font-mono text-[#10b981] flex items-center justify-between"
              >
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>{replaySuccessToast}</span>
                </div>
                <span className="text-[10px] text-[#a1a1aa]">HTTP 200 OK</span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* 3-Panel Grid View */}
          <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[560px]">
            {/* Left Panel: Request Stream List */}
            <div
              className={`lg:col-span-3 border-r border-[#27272a] bg-[#09090b] p-3 flex-col justify-between ${
                mobilePanel === "requests" ? "flex" : "hidden lg:flex"
              }`}
            >
              <div>
                <div className="flex items-center justify-between pb-2 mb-3 border-b border-[#18181b]">
                  <span className="font-mono text-xs uppercase tracking-wider text-[#71717a] font-semibold">
                    Incoming Request Stream
                  </span>
                  <span className="font-mono text-[10px] bg-[#18181b] text-[#a1a1aa] px-1.5 py-0.5 rounded border border-[#27272a]">
                    4 Recorded
                  </span>
                </div>

                <div className="space-y-2">
                  {mockRequests.map((req) => {
                    const isSelected = req.id === selectedReqId;
                    return (
                      <button
                        key={req.id}
                        onClick={() => {
                          setSelectedReqId(req.id);
                          if (mobilePanel === "requests") setMobilePanel("payload");
                        }}
                        className={`w-full text-left p-2.5 rounded-lg border transition-all font-mono text-xs ${
                          isSelected
                            ? "border-[#3f3f46] bg-[#18181b] text-[#fafafa] shadow-md"
                            : "border-[#18181b] bg-[#09090b]/50 text-[#a1a1aa] hover:border-[#27272a] hover:bg-[#18181b]/40"
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1.5">
                          <span
                            className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                              req.method === "POST"
                                ? "bg-[#3b82f6]/10 text-[#3b82f6] border border-[#3b82f6]/20"
                                : "bg-[#10b981]/10 text-[#10b981] border border-[#10b981]/20"
                            }`}
                          >
                            {req.method}
                          </span>
                          <span
                            className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                              req.statusCode === 200
                                ? "bg-[#10b981]/15 text-[#10b981]"
                                : req.statusCode === 500
                                ? "bg-[#ef4444]/15 text-[#ef4444]"
                                : "bg-[#f59e0b]/15 text-[#f59e0b]"
                            }`}
                          >
                            {req.statusCode}
                          </span>
                        </div>
                        <div className="font-medium truncate text-[#fafafa]">{req.endpoint}</div>
                        <div className="flex items-center justify-between text-[10px] text-[#71717a] mt-2">
                          <span>{req.category}</span>
                          <span>{req.latencyMs}ms</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Stream Statistics Bar */}
              <div className="mt-4 pt-3 border-t border-[#18181b] font-mono text-[11px] text-[#71717a] space-y-1.5">
                <div className="flex justify-between">
                  <span>Replays Executed:</span>
                  <span className="text-[#fafafa] font-bold">{replayedCount}</span>
                </div>
                <div className="flex justify-between">
                  <span>HMAC Verification:</span>
                  <span className="text-[#10b981]">100% Valid</span>
                </div>
              </div>
            </div>

            {/* Middle Panel: Payload & Headers Inspector */}
            <div
              className={`lg:col-span-6 border-r border-[#27272a] bg-[#09090b] flex-col ${
                mobilePanel === "payload" ? "flex" : "hidden lg:flex"
              }`}
            >
              {/* Header Bar with Tabs */}
              <div className="flex items-center justify-between border-b border-[#27272a] bg-[#18181b]/40 px-4 py-2">
                <div className="flex items-center gap-1 font-mono text-xs">
                  <button
                    onClick={() => setActiveTab("payload")}
                    className={`px-3 py-1 rounded transition-colors ${
                      activeTab === "payload"
                        ? "bg-[#27272a] text-[#fafafa] font-semibold"
                        : "text-[#a1a1aa] hover:text-[#fafafa]"
                    }`}
                  >
                    Payload JSON
                  </button>
                  <button
                    onClick={() => setActiveTab("headers")}
                    className={`px-3 py-1 rounded transition-colors ${
                      activeTab === "headers"
                        ? "bg-[#27272a] text-[#fafafa] font-semibold"
                        : "text-[#a1a1aa] hover:text-[#fafafa]"
                    }`}
                  >
                    Headers ({Object.keys(currentReq.headers).length})
                  </button>
                  {currentReq.diffs && currentReq.diffs.length > 0 && (
                    <button
                      onClick={() => setActiveTab("diff")}
                      className={`px-3 py-1 rounded transition-colors flex items-center gap-1 ${
                        activeTab === "diff"
                          ? "bg-[#f59e0b]/20 text-[#f59e0b] font-semibold border border-[#f59e0b]/30"
                          : "text-[#f59e0b] hover:opacity-80"
                      }`}
                    >
                      <AlertTriangle className="h-3 w-3" />
                      <span>Diff Alert ({currentReq.diffs.length})</span>
                    </button>
                  )}
                </div>

                <button
                  onClick={copyPayload}
                  className="flex items-center gap-1 font-mono text-xs text-[#a1a1aa] hover:text-[#fafafa] transition-colors"
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-[#10b981]" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copied ? "Copied" : "Copy"}</span>
                </button>
              </div>

              {/* Status Header Badge Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#18181b] bg-[#18181b]/20 px-4 py-2 font-mono text-xs">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-[#fafafa]">{currentReq.endpoint}</span>
                  <span
                    className={`px-2 py-0.5 rounded text-[11px] font-semibold ${
                      currentReq.statusCode === 200
                        ? "bg-[#10b981]/20 text-[#10b981] border border-[#10b981]/30"
                        : "bg-[#ef4444]/20 text-[#ef4444] border border-[#ef4444]/30"
                    }`}
                  >
                    {currentReq.statusCode} {currentReq.statusText}
                  </span>
                </div>

                <div className="flex items-center gap-3 text-[#a1a1aa] text-[11px]">
                  <span>Latency: <strong className="text-[#10b981]">{currentReq.latencyMs}ms</strong></span>
                  <span>Size: <strong className="text-[#fafafa]">{currentReq.size}</strong></span>
                </div>
              </div>

              {/* Active Tab Main Area */}
              <div className="flex-1 p-4 font-mono text-xs overflow-y-auto max-h-[460px]">
                {activeTab === "payload" && (
                  <div className="relative">
                    {driftMode && (
                      <div className="mb-3 rounded border border-[#f59e0b]/30 bg-[#f59e0b]/10 p-2.5 text-[#f59e0b] text-[11px] flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <AlertTriangle className="h-4 w-4 shrink-0" />
                          <span>Schema Drift Simulation Active: Displaying altered payload structure.</span>
                        </div>
                      </div>
                    )}
                    <pre className="text-[#fafafa] leading-relaxed whitespace-pre-wrap">
                      {JSON.stringify(displayedPayload, null, 2)}
                    </pre>
                  </div>
                )}

                {activeTab === "headers" && (
                  <div className="space-y-2">
                    {Object.entries(currentReq.headers).map(([key, value]) => (
                      <div
                        key={key}
                        className="flex flex-col sm:flex-row sm:items-center justify-between rounded border border-[#18181b] bg-[#18181b]/30 p-2 text-xs"
                      >
                        <span className="text-[#60a5fa] font-semibold">{key}:</span>
                        <span className="text-[#34d399] break-all sm:text-right font-mono">{value}</span>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === "diff" && currentReq.diffs && (
                  <div className="space-y-3">
                    <div className="text-[#a1a1aa] text-[11px] border-b border-[#18181b] pb-2">
                      Upstream Schema Drift Diff Analysis:
                    </div>
                    {currentReq.diffs.map((diff, i) => (
                      <div
                        key={i}
                        className={`rounded-md border p-3 font-mono text-xs ${
                          diff.type === "missing"
                            ? "border-[#ef4444]/40 bg-[#ef4444]/10 text-[#ef4444]"
                            : diff.type === "altered"
                            ? "border-[#f59e0b]/40 bg-[#f59e0b]/10 text-[#f59e0b]"
                            : "border-[#10b981]/40 bg-[#10b981]/10 text-[#10b981]"
                        }`}
                      >
                        <div className="flex items-center justify-between font-bold mb-1">
                          <span>[{diff.type.toUpperCase()}] {diff.field}</span>
                        </div>
                        <p className="text-[11px] text-[#fafafa] opacity-90">{diff.message}</p>
                        {diff.expected && (
                          <div className="mt-2 text-[10px] text-[#a1a1aa] font-mono">
                            Expected: <span className="text-[#fafafa]">{diff.expected}</span>
                          </div>
                        )}
                        {diff.received && (
                          <div className="text-[10px] text-[#a1a1aa] font-mono">
                            Received: <span className="text-[#fafafa]">{diff.received}</span>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Right Panel: Micro-Controls & Schema Drift Engine */}
            <div
              className={`lg:col-span-3 bg-[#09090b] p-4 flex-col justify-between ${
                mobilePanel === "controls" ? "flex" : "hidden lg:flex"
              }`}
            >
              <div className="space-y-6">
                <div>
                  <h3 className="font-mono text-xs uppercase tracking-wider text-[#71717a] font-semibold mb-3">
                    Payload Controls & Sandbox
                  </h3>

                  {/* Replay Button */}
                  <button
                    onClick={handleReplay}
                    disabled={isTriggering}
                    className="w-full flex items-center justify-center gap-2 rounded-md border border-[#27272a] bg-[#18181b] py-2.5 px-3 font-mono text-xs font-semibold text-[#fafafa] hover:bg-[#27272a] hover:border-[#3f3f46] transition-colors shadow-sm"
                  >
                    <RotateCcw className={`h-3.5 w-3.5 text-[#3b82f6] ${isTriggering ? "animate-spin" : ""}`} />
                    <span>Replay Payload</span>
                  </button>
                  <p className="mt-1.5 text-[10px] font-mono text-[#71717a]">
                    Re-sends request with exact original HTTP headers & HMAC signature.
                  </p>
                </div>

                {/* Schema Drift Toggle */}
                <div className="rounded-lg border border-[#27272a] bg-[#18181b]/50 p-3">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono text-xs font-semibold text-[#fafafa] flex items-center gap-1.5">
                      <Sliders className="h-3.5 w-3.5 text-[#f59e0b]" />
                      Schema Drift
                    </span>
                    <button
                      onClick={() => {
                        const newMode = !driftMode;
                        setDriftMode(newMode);
                        if (newMode) setActiveTab("diff");
                        else setActiveTab("payload");
                      }}
                      className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                        driftMode ? "bg-[#f59e0b]" : "bg-[#27272a]"
                      }`}
                    >
                      <span
                        className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-[#fafafa] shadow ring-0 transition duration-200 ease-in-out ${
                          driftMode ? "translate-x-4" : "translate-x-0"
                        }`}
                      />
                    </button>
                  </div>
                  <p className="text-[11px] font-mono text-[#a1a1aa]">
                    {driftMode
                      ? "Drift simulator ACTIVE. Highlights missing keys and altered field types."
                      : "Toggle to simulate upstream schema field drops and type mutations."}
                  </p>
                </div>

                {/* HMAC Security Verification Status */}
                <div className="rounded-lg border border-[#10b981]/30 bg-[#10b981]/10 p-3 font-mono text-xs text-[#10b981]">
                  <div className="flex items-center gap-2 font-bold mb-1">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>HMAC SHA-256 Valid</span>
                  </div>
                  <p className="text-[10px] text-[#a1a1aa] leading-relaxed">
                    Signature verified at edge node <span className="text-[#fafafa]">iad1-edge-04</span> with zero latency penalty.
                  </p>
                </div>
              </div>

              {/* Edge Node Info Bottom Card */}
              <div className="mt-6 pt-4 border-t border-[#18181b] font-mono text-[10px] text-[#71717a] space-y-1">
                <div>Proxy Buffer: <span className="text-[#fafafa]">30 Days</span></div>
                <div>Encryption: <span className="text-[#fafafa]">TLS 1.3 / AES-256</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
