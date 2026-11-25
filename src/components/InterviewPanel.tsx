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
      className={`pointer-events-none absolute inset-x-4 bottom-4 z-20 mx-auto w-auto max-w-md transition-all duration-500 ease-out sm:inset-x-auto sm:right-6 sm:bottom-6 sm:top-28 sm:mx-0 sm:w-[22rem] ${
        interview
          ? "translate-y-0 opacity-100"
          : "translate-y-6 opacity-0 sm:translate-y-0 sm:translate-x-4"
      }`}
      aria-hidden={!interview}
    >
      {interview ? (
        <div className="pointer-events-auto flex max-h-[min(70vh,32rem)] flex-col overflow-hidden rounded-2xl border border-white/15 bg-[color-mix(in_oklab,var(--atlas-ink)_88%,transparent)] text-[var(--atlas-foam)] shadow-[0_24px_60px_-28px_rgba(8,28,36,0.7)] backdrop-blur-md sm:max-h-none">
          <div className="flex items-start justify-between gap-3 border-b border-white/10 px-5 py-4">
            <div>
              <p className="font-display text-2xl leading-tight tracking-tight">
                {interview.name}
              </p>
              <p className="mt-1 text-sm text-[var(--atlas-mist)]">
                {interview.place}, {interview.country}
              </p>
            </div>
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              onClick={onClose}
              aria-label="Close interview"
              className="text-[var(--atlas-foam)] hover:bg-white/10 hover:text-white"
            >
              <X />
            </Button>
          </div>
          <div className="space-y-4 overflow-y-auto px-5 py-4">
            <p className="text-[0.95rem] leading-relaxed text-[var(--atlas-foam)]/90">
              {interview.summary}
            </p>
            <ul className="flex flex-wrap gap-2">
              {interview.themes.map((theme) => (
                <li
                  key={theme}
                  className="rounded-md bg-[var(--atlas-marker)]/20 px-2.5 py-1 text-xs font-medium tracking-wide text-[var(--atlas-marker-soft)]"
                >
                  {theme}
                </li>
              ))}
            </ul>
            <p className="text-xs text-[var(--atlas-mist)]">
              Sample entry — replace with your interview notes in{" "}
              <code className="rounded bg-white/10 px-1 py-0.5 text-[0.7rem]">
                src/data/interviews.ts
              </code>
              .
            </p>
          </div>
        </div>
      ) : null}
    </aside>
  );
}
