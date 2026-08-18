"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Command,
  Terminal,
  Copy,
  Zap,
  Check,
  Search,
  Activity,
  Sliders,
  Sparkles,
  ArrowRight,
  X,
  Globe,
  Radio,
  Eye,
} from "lucide-react";

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onToggleMatrixMode: () => void;
  isMatrixMode: boolean;
}

interface CommandItem {
  id: string;
  label: string;
  category: "Developer Actions" | "System Diagnostics" | "Navigation";
  shortcut?: string;
  action: () => void;
  icon: React.ReactNode;
}

export function CommandPalette({
  isOpen,
  onClose,
  onToggleMatrixMode,
  isMatrixMode,
}: CommandPaletteProps) {
  const [search, setSearch] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [pingResult, setPingResult] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2500);
  };

  const commands: CommandItem[] = [
    {
      id: "ping-edge",
      label: "ping edge-iad1",
      category: "Developer Actions",
      shortcut: "⌘P",
      icon: <Activity className="h-4 w-4 text-[#10b981]" />,
      action: () => {
        const pings = [2.1, 1.9, 2.4, 2.0];
        const avg = (pings.reduce((a, b) => a + b, 0) / pings.length).toFixed(1);
        setPingResult(`IAD1-EDGE-04: 4 packets transmitted, 0% packet loss. Avg Latency: ${avg}ms`);
        showToast(`Edge ping response: ${avg}ms`);
      },
    },
    {
      id: "copy-curl",
      label: "copy curl snippet",
      category: "Developer Actions",
      shortcut: "⌘C",
      icon: <Copy className="h-4 w-4 text-[#3b82f6]" />,
      action: () => {
        const cmd = `curl -X POST https://edge.tracelayer.dev/v1/ingest -H "X-TraceLayer-Key: tl_live_8f92k0" -d '{"event":"checkout.completed"}'`;
        navigator.clipboard.writeText(cmd);
        showToast("cURL ingestion command copied to clipboard!");
      },
    },
    {
      id: "toggle-matrix",
      label: isMatrixMode ? "disable monochrome matrix mode" : "toggle monochrome matrix mode",
      category: "Developer Actions",
      shortcut: "⌘M",
      icon: <Sparkles className="h-4 w-4 text-[#4ade80]" />,
      action: () => {
        onToggleMatrixMode();
        showToast(isMatrixMode ? "Matrix mode disabled" : "Monochrome Matrix Mode Activated!");
      },
    },
    {
      id: "trigger-anomaly",
      label: "simulate critical payload anomaly",
      category: "System Diagnostics",
      shortcut: "⌘A",
      icon: <Sliders className="h-4 w-4 text-[#f59e0b]" />,
      action: () => {
        const el = document.getElementById("sandbox");
        if (el) el.scrollIntoView({ behavior: "smooth" });
        showToast("Simulated 500 error anomaly in Webhook Inspector!");
      },
    },
    {
      id: "launch-sandbox",
      label: "launch live sandbox inspector",
      category: "Navigation",
      shortcut: "⌘S",
      icon: <Terminal className="h-4 w-4 text-[#fafafa]" />,
      action: () => {
        const el = document.getElementById("sandbox");
        if (el) el.scrollIntoView({ behavior: "smooth" });
        onClose();
      },
    },
    {
      id: "view-cluster",
      label: "view edge node cluster status",
      category: "System Diagnostics",
      icon: <Globe className="h-4 w-4 text-[#3b82f6]" />,
      action: () => {
        showToast("14/14 Global Edge Nodes Operational (0.12ms Overhead)");
      },
    },
  ];

  const filteredCommands = commands.filter((cmd) =>
    cmd.label.toLowerCase().includes(search.toLowerCase()) ||
    cmd.category.toLowerCase().includes(search.toLowerCase())
  );

  useEffect(() => {
    setSelectedIndex(0);
  }, [search]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (isOpen) onClose();
        else {
          // Open palette
          window.dispatchEvent(new CustomEvent("open-command-palette"));
        }
      }

      if (!isOpen) return;

      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % (filteredCommands.length || 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) => (prev - 1 + filteredCommands.length) % (filteredCommands.length || 1));
      } else if (e.key === "Enter") {
        e.preventDefault();
        if (filteredCommands[selectedIndex]) {
          filteredCommands[selectedIndex].action();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, filteredCommands, selectedIndex, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-[#09090b]/80 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.96 }}
        transition={{ duration: 0.15, ease: "easeOut" }}
        className="w-full max-w-2xl overflow-hidden rounded-xl border border-[#27272a] bg-[#09090b] shadow-2xl"
      >
        {/* Search Input Bar */}
        <div className="flex items-center border-b border-[#27272a] px-4 py-3 bg-[#18181b]/50">
          <Terminal className="h-4 w-4 text-[#10b981] shrink-0 mr-3" />
          <input
            ref={inputRef}
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Type a developer command or search actions..."
            className="w-full bg-transparent font-mono text-sm text-[#fafafa] placeholder-[#71717a] focus:outline-none"
          />
          <button
            onClick={onClose}
            className="ml-2 rounded p-1 text-[#71717a] hover:text-[#fafafa] transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Toast Alert Inside Palette */}
        {toastMessage && (
          <div className="border-b border-[#10b981]/30 bg-[#10b981]/15 px-4 py-2 text-xs font-mono text-[#10b981] flex items-center gap-2">
            <Check className="h-3.5 w-3.5" />
            <span>{toastMessage}</span>
          </div>
        )}

        {/* Ping Result Box */}
        {pingResult && (
          <div className="border-b border-[#3b82f6]/30 bg-[#3b82f6]/10 px-4 py-2 text-xs font-mono text-[#60a5fa]">
            {pingResult}
          </div>
        )}

        {/* Commands List */}
        <div className="max-h-80 overflow-y-auto p-2 font-mono text-xs">
          {filteredCommands.length === 0 ? (
            <div className="p-4 text-center text-[#71717a]">
              No matching developer commands found.
            </div>
          ) : (
            filteredCommands.map((cmd, index) => {
              const isSelected = index === selectedIndex;
              return (
                <button
                  key={cmd.id}
                  onClick={() => {
                    cmd.action();
                  }}
                  onMouseEnter={() => setSelectedIndex(index)}
                  className={`w-full flex items-center justify-between p-2.5 rounded-lg transition-colors text-left ${
                    isSelected
                      ? "bg-[#18181b] text-[#fafafa] border border-[#3f3f46]"
                      : "text-[#a1a1aa] hover:bg-[#18181b]/50"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="shrink-0">{cmd.icon}</span>
                    <span className="font-semibold text-[#fafafa]">
                      &gt; {cmd.label}
                    </span>
                    <span className="text-[10px] text-[#71717a] border border-[#27272a] bg-[#09090b] px-1.5 py-0.5 rounded">
                      {cmd.category}
                    </span>
                  </div>

                  {cmd.shortcut && (
                    <span className="text-[10px] font-mono text-[#71717a] border border-[#27272a] bg-[#09090b] px-1.5 py-0.5 rounded">
                      {cmd.shortcut}
                    </span>
                  )}
                </button>
              );
            })
          )}
        </div>

        {/* Bottom Keyboard Hint Bar */}
        <div className="flex items-center justify-between border-t border-[#18181b] bg-[#18181b]/30 px-4 py-2 font-mono text-[11px] text-[#71717a]">
          <div className="flex items-center gap-3">
            <span><kbd className="rounded border border-[#27272a] bg-[#09090b] px-1 py-0.5 text-[10px] text-[#fafafa]">↑↓</kbd> Navigate</span>
            <span><kbd className="rounded border border-[#27272a] bg-[#09090b] px-1 py-0.5 text-[10px] text-[#fafafa]">↵</kbd> Execute</span>
            <span><kbd className="rounded border border-[#27272a] bg-[#09090b] px-1 py-0.5 text-[10px] text-[#fafafa]">ESC</kbd> Close</span>
          </div>
          <span>TraceLayer CLI v1.4.2</span>
        </div>
      </motion.div>
    </div>
  );
}
