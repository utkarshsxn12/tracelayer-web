"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { InspectorDemo } from "@/components/InspectorDemo";
import { FeatureGrid } from "@/components/FeatureGrid";

export default function Home() {
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col bg-[#09090b] text-[#fafafa]">
      <Navbar onOpenCommandPalette={() => setCommandPaletteOpen(true)} />
      <main className="flex-1">
        <Hero />
        <InspectorDemo />
        <FeatureGrid />
      </main>
    </div>
  );
}
