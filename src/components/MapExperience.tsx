"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { InterviewPanel } from "@/components/InterviewPanel";
import { interviews } from "@/data/interviews";

const WorldMap = dynamic(
  () => import("@/components/WorldMap").then((mod) => mod.WorldMap),
  {
    ssr: false,
    loading: () => (
      <div className="absolute inset-0 flex items-center justify-center">
        <p className="font-display text-lg text-[var(--atlas-mist)] animate-pulse">
          Drawing the atlas…
        </p>
      </div>
    ),
  },
);

export function MapExperience() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected =
    interviews.find((interview) => interview.id === selectedId) ?? null;

  return (
    <div className="relative min-h-[100dvh] overflow-hidden bg-[var(--atlas-ocean)]">
      <div className="atlas-glow pointer-events-none absolute inset-0" aria-hidden />
      <div className="atlas-grain pointer-events-none absolute inset-0 opacity-40" aria-hidden />

      <header className="pointer-events-none absolute inset-x-0 top-0 z-10 bg-gradient-to-b from-[var(--atlas-ocean)]/90 via-[var(--atlas-ocean)]/45 to-transparent px-5 pt-6 pb-16 sm:px-8 sm:pt-8">
        <div className="pointer-events-auto max-w-xl animate-fade-up">
          <p className="font-display text-4xl tracking-tight text-[var(--atlas-foam)] drop-shadow-[0_2px_12px_rgba(8,32,40,0.45)] sm:text-5xl md:text-6xl">
            Interview Atlas
          </p>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-[var(--atlas-mist)] sm:text-base">
            An interactive map of people’s backgrounds from class interviews.
            Drag to explore, then click a pin.
          </p>
        </div>
      </header>

      <WorldMap
        interviews={interviews}
        selectedId={selectedId}
        onSelect={(id) =>
          setSelectedId((current) => (current === id ? null : id))
        }
      />

      <InterviewPanel
        interview={selected}
        onClose={() => setSelectedId(null)}
      />

      <footer className="pointer-events-none absolute inset-x-0 bottom-0 z-10 px-5 pb-5 sm:px-8">
        <p className="text-xs text-[var(--atlas-mist)]/80 sm:text-sm">
          {interviews.length} sample voices · scroll to zoom · click a marker
        </p>
      </footer>
    </div>
  );
}
