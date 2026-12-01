"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  emptyStoryDraft,
  normalizeCommunityStory,
  storyRequestHeaders,
  type CommunityStory,
  type StoryDraft,
} from "@/lib/stories";
import { MapPin, X } from "lucide-react";

type ShareStoryPanelProps = {
  open: boolean;
  placeMode: boolean;
  draft: StoryDraft;
  editingId: string | null;
  onDraftChange: (draft: StoryDraft) => void;
  onClose: () => void;
  onStartPlace: () => void;
  onCancelPlace: () => void;
  onSaved: (story: CommunityStory) => void;
};

export function ShareStoryPanel({
  open,
  placeMode,
  draft,
  editingId,
  onDraftChange,
  onClose,
  onStartPlace,
  onCancelPlace,
  onSaved,
}: ShareStoryPanelProps) {
  const [status, setStatus] = useState<"idle" | "saving" | "error">("idle");
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const isEditing = Boolean(editingId);

  useEffect(() => {
    if (!open) {
      setStatus("idle");
      setError(null);
      setNotice(null);
    }
  }, [open]);

  const pinReady = draft.lat !== null && draft.lng !== null;
  const canSubmit =
    Boolean(draft.country.trim()) &&
    Boolean(draft.background.trim()) &&
    pinReady &&
    (draft.anonymous || Boolean(draft.name.trim()));

  const update = <K extends keyof StoryDraft>(key: K, value: StoryDraft[K]) => {
    onDraftChange({ ...draft, [key]: value });
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!canSubmit || status === "saving") return;

    setStatus("saving");
    setError(null);
    setNotice(null);

    const payload = {
      name: draft.anonymous ? "Anonymous" : draft.name.trim(),
      isAnonymous: draft.anonymous || !draft.name.trim(),
      country: draft.country.trim(),
      place: draft.country.trim(),
      background: draft.background.trim(),
      traditions: draft.traditions.trim(),
      missingFromHistory: draft.missingFromHistory.trim(),
      takeaway: draft.takeaway.trim(),
      lat: draft.lat,
      lng: draft.lng,
    };

    const fallbackId = editingId ?? `community-${crypto.randomUUID()}`;
    let saved =
      normalizeCommunityStory({
        ...payload,
        lat: draft.lat ?? undefined,
        lng: draft.lng ?? undefined,
        id: fallbackId,
        canEdit: true,
        canDelete: true,
      }) ?? null;

    try {
      const response = await fetch(
        isEditing ? `/api/stories/${editingId}` : "/api/stories",
        {
          method: isEditing ? "PATCH" : "POST",
          headers: storyRequestHeaders({
            "Content-Type": "application/json",
          }),
          body: JSON.stringify(payload),
        },
      );
      const data = (await response.json()) as {
        story?: CommunityStory;
        error?: string;
        shared?: boolean;
      };

      if (response.ok && data.story) {
        saved = normalizeCommunityStory({
          ...data.story,
          canEdit: true,
          canDelete: true,
        });
        if (data.shared === false) {
          setNotice(
            "Saved on this device for now. Shared storage turns on when the app database is connected.",
          );
        }
      } else if (data.story && !isEditing) {
        saved = normalizeCommunityStory({
          ...data.story,
          canEdit: true,
          canDelete: true,
        });
        setNotice(
          "Could not reach shared storage, so this pin stays on this browser.",
        );
      } else if (!response.ok) {
        throw new Error(
          data.error ||
            (isEditing
              ? "Could not update your story."
              : "Could not save your story."),
        );
      }
    } catch (err) {
      if (!saved || isEditing) {
        setStatus("error");
        setError(
          err instanceof Error
            ? err.message
            : isEditing
              ? "Could not update your story."
              : "Could not save your story.",
        );
        return;
      }
      setNotice(
        "Could not reach shared storage, so this pin stays on this browser.",
      );
    }

    if (!saved) {
      setStatus("error");
      setError("A country, background, and map pin are required.");
      return;
    }

    onSaved({ ...saved, canEdit: true, canDelete: true });
    onDraftChange(emptyStoryDraft());
    setStatus("idle");
  };

  return (
    <aside
      className={`pointer-events-none absolute inset-x-4 bottom-4 z-30 mx-auto w-auto max-w-lg transition-all duration-500 ease-out sm:inset-x-auto sm:left-6 sm:bottom-6 sm:top-24 sm:mx-0 sm:w-[26rem] ${
        open
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-6 opacity-0 sm:translate-y-0 sm:-translate-x-4"
      }`}
      aria-hidden={!open}
    >
      {open ? (
        <div className="pointer-events-auto flex max-h-[min(78vh,40rem)] flex-col overflow-hidden rounded-2xl border border-white/15 bg-[color-mix(in_oklab,var(--atlas-ink)_92%,transparent)] text-[var(--atlas-foam)] shadow-[0_24px_60px_-28px_rgba(8,28,36,0.75)] backdrop-blur-md">
          <div className="flex items-start justify-between gap-3 border-b border-white/10 px-5 py-4">
            <div>
              <p className="font-display text-2xl leading-tight tracking-tight">
                {isEditing ? "Edit your story" : "Add your story"}
              </p>
              <p className="mt-1 text-sm text-[var(--atlas-mist)]">
                {isEditing
                  ? "Update the text or move the pin, then save."
                  : "Share your history, then drop a pin where it belongs."}
              </p>
            </div>
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              onClick={onClose}
              aria-label="Close share form"
              className="text-[var(--atlas-foam)] hover:bg-white/10 hover:text-white"
            >
              <X />
            </Button>
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-4 overflow-y-auto px-5 py-4"
          >
            <label className="flex items-center gap-2 text-sm text-[var(--atlas-foam)]">
              <input
                type="checkbox"
                checked={draft.anonymous}
                onChange={(event) => update("anonymous", event.target.checked)}
                className="size-4 rounded border-white/30 bg-transparent accent-[var(--atlas-marker)]"
              />
              Stay anonymous
            </label>

            {!draft.anonymous ? (
              <Field
                label="Your name"
                value={draft.name}
                onChange={(value) => update("name", value)}
                placeholder="How should the pin introduce you?"
                required
              />
            ) : null}

            <Field
              label="Country or place"
              value={draft.country}
              onChange={(value) => update("country", value)}
              placeholder="Country shown on the pin"
              required
            />

            <TextArea
              label="Your history"
              value={draft.background}
              onChange={(value) => update("background", value)}
              placeholder="Where you come from, how you grew up, what still lives with you."
              required
              rows={4}
            />

            <TextArea
              label="Traditions that matter"
              value={draft.traditions}
              onChange={(value) => update("traditions", value)}
              placeholder="Optional: food, language, holidays, family habits."
              rows={3}
            />

            <TextArea
              label="Where history goes quiet"
              value={draft.missingFromHistory}
              onChange={(value) => update("missingFromHistory", value)}
              placeholder="Optional: what official stories leave out about people like you."
              rows={3}
            />

            <TextArea
              label="Takeaway for visitors"
              value={draft.takeaway}
              onChange={(value) => update("takeaway", value)}
              placeholder="Optional: one thing you want someone to remember."
              rows={2}
            />

            <div className="rounded-xl border border-white/12 bg-white/5 px-3.5 py-3">
              <p className="text-[0.65rem] font-medium uppercase tracking-[0.16em] text-[var(--atlas-mist)]">
                Pin on the map
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[var(--atlas-foam)]/90">
                {pinReady
                  ? `Pinned at ${draft.lat!.toFixed(2)}°, ${draft.lng!.toFixed(2)}°.`
                  : placeMode
                    ? "Drag to rotate if needed, then click the globe to drop your pin."
                    : "Place a pin where this story lives."}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {placeMode ? (
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={onCancelPlace}
                    className="border-white/20 bg-transparent text-[var(--atlas-foam)] hover:bg-white/10 hover:text-white"
                  >
                    Cancel placing
                  </Button>
                ) : (
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={onStartPlace}
                    className="border-white/20 bg-transparent text-[var(--atlas-foam)] hover:bg-white/10 hover:text-white"
                  >
                    <MapPin data-icon="inline-start" />
                    {pinReady ? "Move pin" : "Place pin"}
                  </Button>
                )}
              </div>
            </div>

            {error ? (
              <p className="text-sm text-[var(--atlas-marker-soft)]" role="alert">
                {error}
              </p>
            ) : null}
            {notice ? (
              <p className="text-sm text-[var(--atlas-mist)]">{notice}</p>
            ) : null}

            <Button
              type="submit"
              disabled={!canSubmit || status === "saving"}
              className="w-full"
            >
              {status === "saving"
                ? "Saving…"
                : isEditing
                  ? "Save changes"
                  : "Add pin to the atlas"}
            </Button>
          </form>
        </div>
      ) : null}
    </aside>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  required,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="text-[0.65rem] font-medium uppercase tracking-[0.16em] text-[var(--atlas-mist)]">
        {label}
      </span>
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        required={required}
        className="mt-1.5 w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-sm text-[var(--atlas-foam)] outline-none placeholder:text-[var(--atlas-mist)]/55 focus:border-[var(--atlas-marker-soft)] focus:ring-2 focus:ring-[var(--atlas-marker-soft)]/30"
      />
    </label>
  );
}

function TextArea({
  label,
  value,
  onChange,
  placeholder,
  required,
  rows,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  required?: boolean;
  rows: number;
}) {
  return (
    <label className="block">
      <span className="text-[0.65rem] font-medium uppercase tracking-[0.16em] text-[var(--atlas-mist)]">
        {label}
      </span>
      <textarea
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        required={required}
        rows={rows}
        className="mt-1.5 w-full resize-y rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-sm leading-relaxed text-[var(--atlas-foam)] outline-none placeholder:text-[var(--atlas-mist)]/55 focus:border-[var(--atlas-marker-soft)] focus:ring-2 focus:ring-[var(--atlas-marker-soft)]/30"
      />
    </label>
  );
}
