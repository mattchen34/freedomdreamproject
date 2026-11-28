"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useState } from "react";
import { InterviewPanel } from "@/components/InterviewPanel";
import { buttonVariants } from "@/components/ui/button";
import { interviews } from "@/data/interviews";
import { cn } from "@/lib/utils";
import { Presentation } from "lucide-react";

const StoryGlobe = dynamic(
  () => import("@/components/StoryGlobe").then((mod) => mod.StoryGlobe),
  {
    ssr: false,
    loading: () => (
      <div className="absolute inset-0 flex items-center justify-center">
        <p className="font-display text-lg text-[var(--atlas-mist)] animate-pulse">
          Spinning the globe…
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
    <div className="relative min-h-[100dvh] overflow-hidden bg-[var(--atlas-ocean-deep)]">
      <div className="atlas-glow pointer-events-none absolute inset-0" aria-hidden />
      <div className="atlas-grain pointer-events-none absolute inset-0 opacity-30" aria-hidden />

      <header className="pointer-events-none absolute inset-x-0 top-0 z-10 bg-gradient-to-b from-[var(--atlas-ocean-deep)] via-[var(--atlas-ocean-deep)]/70 to-transparent px-5 pt-6 pb-20 sm:px-8 sm:pt-8">
        <div className="pointer-events-auto max-w-2xl animate-fade-up">
          <p className="text-[0.7rem] font-medium uppercase tracking-[0.22em] text-[var(--atlas-marker-soft)]">
            Freedom dream project
          </p>
          <h1 className="mt-2 font-display text-4xl tracking-tight text-[var(--atlas-foam)] sm:text-5xl md:text-6xl">
            Living Atlas
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--atlas-mist)] sm:text-base">
            A spinning globe of stories official history leaves out, so every
            community can be seen, held, and shared with pride.
          </p>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--atlas-foam)]/75 sm:text-[0.95rem]">
            Guiding question:{" "}
            <span className="text-[var(--atlas-foam)]">
              How can we preserve and honor the stories of underrepresented
              people when official history leaves them out?
            </span>
          </p>
        </div>
      </header>

      <StoryGlobe
        interviews={interviews}
        selectedId={selectedId}
        onSelect={setSelectedId}
      />

      <Link
        href="/slides"
        className={cn(
          buttonVariants({ variant: "outline", size: "sm" }),
          "absolute top-1/2 left-4 z-20 -translate-y-1/2 border-white/20 bg-[color-mix(in_oklab,var(--atlas-ink)_78%,transparent)] text-[var(--atlas-foam)] shadow-[0_12px_32px_-16px_rgba(8,28,36,0.8)] backdrop-blur-md hover:bg-white/10 hover:text-white sm:left-6",
        )}
      >
        <Presentation data-icon="inline-start" />
        Project slides
      </Link>

      <InterviewPanel
        interview={selected}
        onClose={() => setSelectedId(null)}
      />

      <footer className="pointer-events-none absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-[var(--atlas-ocean-deep)]/90 to-transparent px-5 pb-5 pt-10 sm:px-8">
        <p className="text-xs text-[var(--atlas-mist)]/85 sm:text-sm">
          Drag to spin · click a glowing pin to open a story
        </p>
      </footer>
    </div>
  );
}
