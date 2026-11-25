"use client";

import { Button } from "@/components/ui/button";
import type { Interview } from "@/data/interviews";
import { X } from "lucide-react";

type InterviewPanelProps = {
  interview: Interview | null;
  onClose: () => void;
};

export function InterviewPanel({ interview, onClose }: InterviewPanelProps) {
  return (
    <aside
      className={`pointer-events-none absolute inset-x-4 bottom-4 z-20 mx-auto w-auto max-w-lg transition-all duration-500 ease-out sm:inset-x-auto sm:right-6 sm:bottom-6 sm:top-24 sm:mx-0 sm:w-[26rem] ${
        interview
          ? "translate-y-0 opacity-100"
          : "translate-y-6 opacity-0 sm:translate-y-0 sm:translate-x-4"
      }`}
      aria-hidden={!interview}
    >
      {interview ? (
        <div className="pointer-events-auto flex max-h-[min(72vh,36rem)] flex-col overflow-hidden rounded-2xl border border-white/15 bg-[color-mix(in_oklab,var(--atlas-ink)_90%,transparent)] text-[var(--atlas-foam)] shadow-[0_24px_60px_-28px_rgba(8,28,36,0.75)] backdrop-blur-md">
          <div className="flex items-start justify-between gap-3 border-b border-white/10 px-5 py-4">
            <div>
              <p className="text-[0.65rem] font-medium uppercase tracking-[0.18em] text-[var(--atlas-marker-soft)]">
                {interview.source === "interview-notes"
                  ? "From interview notes"
                  : "Composite portrait"}
              </p>
              <p className="mt-1 font-display text-2xl leading-tight tracking-tight">
                {interview.name}
              </p>
              <p className="mt-1 text-sm text-[var(--atlas-mist)]">
                {interview.place}
              </p>
            </div>
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              onClick={onClose}
              aria-label="Close story"
              className="text-[var(--atlas-foam)] hover:bg-white/10 hover:text-white"
            >
              <X />
            </Button>
          </div>

          <div className="space-y-4 overflow-y-auto px-5 py-4">
            <StoryBlock label="Background" body={interview.background} />
            <StoryBlock label="Traditions that matter" body={interview.traditions} />
            <StoryBlock
              label="Where history goes quiet"
              body={interview.missingFromHistory}
            />
            <div className="rounded-xl border border-[var(--atlas-marker)]/35 bg-[var(--atlas-marker)]/10 px-3.5 py-3">
              <p className="text-[0.65rem] font-medium uppercase tracking-[0.16em] text-[var(--atlas-marker-soft)]">
                If you see this pin, take this with you
              </p>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-[var(--atlas-foam)]">
                {interview.takeaway}
              </p>
            </div>
            <ul className="flex flex-wrap gap-2">
              {interview.themes.map((theme) => (
                <li
                  key={theme}
                  className="rounded-md bg-white/10 px-2.5 py-1 text-xs font-medium tracking-wide text-[var(--atlas-mist)]"
                >
                  {theme}
                </li>
              ))}
            </ul>
            {interview.source === "composite" ? (
              <p className="text-xs text-[var(--atlas-mist)]/80">
                Placeholder story while more interviews are finished—swap it
                for a real voice in{" "}
                <code className="rounded bg-white/10 px-1 py-0.5 text-[0.7rem]">
                  src/data/interviews.ts
                </code>
                .
              </p>
            ) : null}
          </div>
        </div>
      ) : null}
    </aside>
  );
}

function StoryBlock({ label, body }: { label: string; body: string }) {
  return (
    <div>
      <p className="text-[0.65rem] font-medium uppercase tracking-[0.16em] text-[var(--atlas-mist)]">
        {label}
      </p>
      <p className="mt-1.5 text-[0.92rem] leading-relaxed text-[var(--atlas-foam)]/92">
        {body}
      </p>
    </div>
  );
}
