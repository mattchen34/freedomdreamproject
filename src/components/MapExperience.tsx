"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { InterviewPanel } from "@/components/InterviewPanel";
import { ManagePinsPanel } from "@/components/ManagePinsPanel";
import { ShareStoryPanel } from "@/components/ShareStoryPanel";
import { buttonVariants, Button } from "@/components/ui/button";
import { interviews } from "@/data/interviews";
import {
  emptyStoryDraft,
  markStoryOwned,
  mergeStories,
  normalizeCommunityStory,
  readLocalCommunityStories,
  storyToDraft,
  unmarkStoryOwned,
  withLocalPermissions,
  writeLocalCommunityStories,
  type CommunityStory,
  type StoryDraft,
} from "@/lib/stories";
import { cn } from "@/lib/utils";
import { ListFilter, MapPinned, Presentation } from "lucide-react";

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
  const [community, setCommunity] = useState<CommunityStory[]>([]);
  const [shareOpen, setShareOpen] = useState(false);
  const [manageOpen, setManageOpen] = useState(false);
  const [placeMode, setPlaceMode] = useState(false);
  const [draft, setDraft] = useState<StoryDraft>(emptyStoryDraft);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [canModerate, setCanModerate] = useState(false);

  useEffect(() => {
    const local = withLocalPermissions(readLocalCommunityStories());
    setCommunity(local);

    let cancelled = false;
    (async () => {
      try {
        const response = await fetch("/api/stories");
        if (!response.ok) return;
        const data = (await response.json()) as {
          stories?: CommunityStory[];
          shared?: boolean;
          canModerate?: boolean;
        };
        if (cancelled) return;
        setCanModerate(Boolean(data.canModerate));

        const remote = (data.stories ?? [])
          .map((item) => normalizeCommunityStory(item))
          .filter((item): item is CommunityStory => item !== null);

        if (data.shared) {
          const next = withLocalPermissions(remote);
          setCommunity(next);
          writeLocalCommunityStories(next);
          return;
        }

        if (remote.length === 0) return;
        const byId = new Map<string, CommunityStory>();
        for (const story of [...local, ...remote]) {
          byId.set(story.id, story);
        }
        const merged = withLocalPermissions(Array.from(byId.values()));
        setCommunity(merged);
        writeLocalCommunityStories(merged);
      } catch {
        // Keep local stories if the API is unavailable.
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  const allStories = useMemo(
    () => mergeStories(interviews, community),
    [community],
  );

  const selected =
    allStories.find((interview) => interview.id === selectedId) ?? null;

  const draftPin =
    draft.lat !== null && draft.lng !== null
      ? { lat: draft.lat, lng: draft.lng }
      : null;

  const openShare = () => {
    setSelectedId(null);
    setManageOpen(false);
    setEditingId(null);
    setDraft(emptyStoryDraft());
    setShareOpen(true);
  };

  const closeShare = () => {
    setShareOpen(false);
    setPlaceMode(false);
    setEditingId(null);
  };

  const openEdit = (story: CommunityStory) => {
    setManageOpen(false);
    setSelectedId(null);
    setEditingId(story.id);
    setDraft(storyToDraft(story));
    setShareOpen(true);
  };

  const handleSaved = (story: CommunityStory) => {
    markStoryOwned(story.id);
    setCommunity((current) => {
      const next = withLocalPermissions([
        story,
        ...current.filter((item) => item.id !== story.id),
      ]);
      writeLocalCommunityStories(next);
      return next;
    });
    setShareOpen(false);
    setPlaceMode(false);
    setEditingId(null);
    setSelectedId(story.id);
  };

  const deleteStory = async (id: string) => {
    const response = await fetch(`/api/stories/${id}`, { method: "DELETE" });
    if (!response.ok) {
      const data = (await response.json().catch(() => ({}))) as {
        error?: string;
      };
      // Local-only pins can still be removed from this browser.
      if (response.status !== 404) {
        throw new Error(data.error || "Could not delete pin.");
      }
    }
    unmarkStoryOwned(id);
    setCommunity((current) => {
      const next = current.filter((item) => item.id !== id);
      writeLocalCommunityStories(next);
      return next;
    });
    if (selectedId === id) setSelectedId(null);
    if (editingId === id) closeShare();
  };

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
        interviews={allStories}
        selectedId={selectedId}
        onSelect={(id) => {
          if (shareOpen) setShareOpen(false);
          if (manageOpen) setManageOpen(false);
          setPlaceMode(false);
          setEditingId(null);
          setSelectedId(id);
        }}
        placeMode={placeMode}
        draftPin={draftPin}
        onGlobeClick={({ lat, lng }) => {
          setDraft((current) => ({ ...current, lat, lng }));
          setPlaceMode(false);
        }}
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

      <div className="absolute top-1/2 right-4 z-20 flex -translate-y-1/2 flex-col gap-2 sm:right-6">
        {!shareOpen && !manageOpen ? (
          <Button
            type="button"
            size="sm"
            onClick={openShare}
            className="shadow-[0_12px_32px_-16px_rgba(8,28,36,0.8)]"
          >
            <MapPinned data-icon="inline-start" />
            Add your story
          </Button>
        ) : null}
        {canModerate && !shareOpen && !manageOpen ? (
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => {
              setSelectedId(null);
              setShareOpen(false);
              setManageOpen(true);
            }}
            className="border-white/20 bg-[color-mix(in_oklab,var(--atlas-ink)_78%,transparent)] text-[var(--atlas-foam)] shadow-[0_12px_32px_-16px_rgba(8,28,36,0.8)] backdrop-blur-md hover:bg-white/10 hover:text-white"
          >
            <ListFilter data-icon="inline-start" />
            Manage pins
          </Button>
        ) : null}
      </div>

      <ShareStoryPanel
        open={shareOpen}
        placeMode={placeMode}
        draft={draft}
        editingId={editingId}
        onDraftChange={setDraft}
        onClose={closeShare}
        onStartPlace={() => {
          setSelectedId(null);
          setPlaceMode(true);
        }}
        onCancelPlace={() => setPlaceMode(false)}
        onSaved={handleSaved}
      />

      <ManagePinsPanel
        open={manageOpen}
        stories={community}
        onClose={() => setManageOpen(false)}
        onDelete={deleteStory}
        onSelect={(id) => {
          setManageOpen(false);
          setSelectedId(id);
        }}
      />

      <InterviewPanel
        interview={selected}
        onClose={() => setSelectedId(null)}
        onEdit={openEdit}
        onDelete={async (story) => {
          await deleteStory(story.id);
        }}
      />

      <footer className="pointer-events-none absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-[var(--atlas-ocean-deep)]/90 to-transparent px-5 pb-5 pt-10 sm:px-8">
        <p className="text-xs text-[var(--atlas-mist)]/85 sm:text-sm">
          {placeMode
            ? "Drag to rotate, then click the globe to place your pin"
            : "Drag to spin · click a glowing pin to open a story · add yours anytime"}
        </p>
      </footer>
    </div>
  );
}
