"use client";

import React, { useState, useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { InspectorDemo } from "@/components/InspectorDemo";
import { FeatureGrid } from "@/components/FeatureGrid";
import { Footer } from "@/components/Footer";
import { CommandPalette } from "@/components/CommandPalette";

export default function Home() {
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [isMatrixMode, setIsMatrixMode] = useState(false);

  useEffect(() => {
    const handleOpenEvent = () => setCommandPaletteOpen(true);
    window.addEventListener("open-command-palette", handleOpenEvent);
    return () => window.removeEventListener("open-command-palette", handleOpenEvent);
  }, []);

  const toggleMatrixMode = () => {
    setIsMatrixMode((prev) => {
      const next = !prev;
      if (next) {
        document.documentElement.classList.add("matrix-mode");
      } else {
        document.documentElement.classList.remove("matrix-mode");
      }
      return next;
    });
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#09090b] text-[#fafafa] selection:bg-[#27272a] overflow-x-hidden">
      <Navbar onOpenCommandPalette={() => setCommandPaletteOpen(true)} />
      <main className="flex-1">
        <Hero />
        <InspectorDemo />
        <FeatureGrid />
      </main>
      <Footer />

      {/* Easter Egg Command Palette */}
      <CommandPalette
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
        onToggleMatrixMode={toggleMatrixMode}
        isMatrixMode={isMatrixMode}
      />
    </div>
  );
}
