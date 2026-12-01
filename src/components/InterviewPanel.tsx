"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import type { Interview } from "@/data/interviews";
import type { CommunityStory } from "@/lib/stories";
import { Pencil, Trash2, X } from "lucide-react";

type InterviewPanelProps = {
  interview: Interview | CommunityStory | null;
  onClose: () => void;
  onEdit?: (story: CommunityStory) => void;
  onDelete?: (story: CommunityStory) => Promise<void>;
};

function isCommunity(story: Interview | CommunityStory): story is CommunityStory {
  return "kind" in story && story.kind === "community";
}

export function InterviewPanel({
  interview,
  onClose,
  onEdit,
  onDelete,
}: InterviewPanelProps) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const community = interview && isCommunity(interview) ? interview : null;

  const handleDelete = async () => {
    if (!community || !onDelete) return;
    if (!window.confirm(`Delete the pin for ${community.name}?`)) return;
    setBusy(true);
    setError(null);
    try {
      await onDelete(community);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not delete pin.");
      setBusy(false);
    }
  };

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
              <p className="font-display text-2xl leading-tight tracking-tight">
                {interview.name}
              </p>
              <p className="mt-1 text-sm text-[var(--atlas-mist)]">
                {interview.place}
              </p>
              {community ? (
                <p className="mt-2 text-[0.65rem] font-medium uppercase tracking-[0.16em] text-[#a8d8cb]">
                  Community pin
                </p>
              ) : null}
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
            {interview.takeaway.trim() ? (
              <div className="rounded-xl border border-[var(--atlas-marker)]/35 bg-[var(--atlas-marker)]/10 px-3.5 py-3">
                <p className="text-[0.65rem] font-medium uppercase tracking-[0.16em] text-[var(--atlas-marker-soft)]">
                  If you see this pin, take this with you
                </p>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-[var(--atlas-foam)]">
                  {interview.takeaway}
                </p>
              </div>
            ) : null}

            {community && (community.canEdit || community.canDelete) ? (
              <div className="flex flex-wrap gap-2 border-t border-white/10 pt-4">
                {community.canEdit && onEdit ? (
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => onEdit(community)}
                    className="border-white/20 bg-transparent text-[var(--atlas-foam)] hover:bg-white/10 hover:text-white"
                  >
                    <Pencil data-icon="inline-start" />
                    Edit
                  </Button>
                ) : null}
                {community.canDelete && onDelete ? (
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    disabled={busy}
                    onClick={handleDelete}
                    className="border-white/20 bg-transparent text-[var(--atlas-marker-soft)] hover:bg-white/10 hover:text-white"
                  >
                    <Trash2 data-icon="inline-start" />
                    {busy ? "Deleting…" : "Delete"}
                  </Button>
                ) : null}
              </div>
            ) : null}

            {error ? (
              <p className="text-sm text-[var(--atlas-marker-soft)]" role="alert">
                {error}
              </p>
            ) : null}
          </div>
        </div>
      ) : null}
    </aside>
  );
}

function StoryBlock({ label, body }: { label: string; body: string }) {
  if (!body.trim()) return null;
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
