"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import type { CommunityStory } from "@/lib/stories";
import { Trash2, X } from "lucide-react";

type ManagePinsPanelProps = {
  open: boolean;
  stories: CommunityStory[];
  onClose: () => void;
  onDelete: (id: string) => Promise<void>;
  onSelect: (id: string) => void;
};

export function ManagePinsPanel({
  open,
  stories,
  onClose,
  onDelete,
  onSelect,
}: ManagePinsPanelProps) {
  const [busyId, setBusyId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleDelete = async (story: CommunityStory) => {
    const label = `${story.name} (${story.place})`;
    if (!window.confirm(`Delete the pin for ${label}?`)) return;
    setBusyId(story.id);
    setError(null);
    try {
      await onDelete(story.id);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not delete pin.");
    } finally {
      setBusyId(null);
    }
  };

  return (
    <aside
      className={`pointer-events-none absolute inset-x-4 bottom-4 z-30 mx-auto w-auto max-w-lg transition-all duration-500 ease-out sm:inset-x-auto sm:right-6 sm:bottom-6 sm:top-24 sm:mx-0 sm:w-[26rem] ${
        open
          ? "translate-y-0 opacity-100"
          : "translate-y-6 opacity-0 sm:translate-y-0 sm:translate-x-4"
      }`}
      aria-hidden={!open}
    >
      {open ? (
        <div className="pointer-events-auto flex max-h-[min(78vh,40rem)] flex-col overflow-hidden rounded-2xl border border-white/15 bg-[color-mix(in_oklab,var(--atlas-ink)_92%,transparent)] text-[var(--atlas-foam)] shadow-[0_24px_60px_-28px_rgba(8,28,36,0.75)] backdrop-blur-md">
          <div className="flex items-start justify-between gap-3 border-b border-white/10 px-5 py-4">
            <div>
              <p className="font-display text-2xl leading-tight tracking-tight">
                Manage pins
              </p>
              <p className="mt-1 text-sm text-[var(--atlas-mist)]">
                Delete any community pin from the atlas.
              </p>
            </div>
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              onClick={onClose}
              aria-label="Close manage pins"
              className="text-[var(--atlas-foam)] hover:bg-white/10 hover:text-white"
            >
              <X />
            </Button>
          </div>

          <div className="overflow-y-auto px-5 py-4">
            {error ? (
              <p className="mb-3 text-sm text-[var(--atlas-marker-soft)]" role="alert">
                {error}
              </p>
            ) : null}

            {stories.length === 0 ? (
              <p className="text-sm text-[var(--atlas-mist)]">
                No community pins yet.
              </p>
            ) : (
              <ul className="space-y-2">
                {stories.map((story) => (
                  <li
                    key={story.id}
                    className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2.5"
                  >
                    <button
                      type="button"
                      className="min-w-0 flex-1 text-left"
                      onClick={() => onSelect(story.id)}
                    >
                      <p className="truncate text-sm font-medium text-[var(--atlas-foam)]">
                        {story.name}
                      </p>
                      <p className="truncate text-xs text-[var(--atlas-mist)]">
                        {story.place}
                      </p>
                    </button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-sm"
                      disabled={busyId === story.id}
                      onClick={() => handleDelete(story)}
                      aria-label={`Delete ${story.name}`}
                      className="text-[var(--atlas-marker-soft)] hover:bg-white/10 hover:text-white"
                    >
                      <Trash2 />
                    </Button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      ) : null}
    </aside>
  );
}
