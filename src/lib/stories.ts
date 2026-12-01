import type { Interview } from "@/data/interviews";

export type CommunityStory = Interview & {
  kind: "community";
  isAnonymous: boolean;
  createdAt?: string;
};

export type StoryDraft = {
  name: string;
  anonymous: boolean;
  country: string;
  background: string;
  traditions: string;
  missingFromHistory: string;
  takeaway: string;
  lat: number | null;
  lng: number | null;
};

export const emptyStoryDraft = (): StoryDraft => ({
  name: "",
  anonymous: false,
  country: "",
  background: "",
  traditions: "",
  missingFromHistory: "",
  takeaway: "",
  lat: null,
  lng: null,
});

const STORAGE_KEY = "living-atlas-community-stories-v1";

function clampText(value: unknown, max: number) {
  return String(value ?? "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
}

export function normalizeCommunityStory(
  input: Partial<CommunityStory> & {
    lat?: number;
    lng?: number;
    isAnonymous?: boolean;
  },
): CommunityStory | null {
  const lat = Number(input.lat);
  const lng = Number(input.lng);
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null;
  if (lat < -90 || lat > 90 || lng < -180 || lng > 180) return null;

  const isAnonymous = Boolean(input.isAnonymous);
  const name = isAnonymous
    ? "Anonymous"
    : clampText(input.name, 80) || "Anonymous";
  const country = clampText(input.country || input.place, 80);
  const background = clampText(input.background, 1200);
  if (!country || !background) return null;

  return {
    id: clampText(input.id, 80) || `community-${crypto.randomUUID()}`,
    name,
    place: country,
    country,
    lat,
    lng,
    background,
    traditions: clampText(input.traditions, 1200),
    missingFromHistory: clampText(input.missingFromHistory, 1200),
    takeaway: clampText(input.takeaway, 600),
    kind: "community",
    isAnonymous: isAnonymous || name === "Anonymous",
    createdAt: input.createdAt,
  };
}

export function readLocalCommunityStories(): CommunityStory[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed
      .map((item) => normalizeCommunityStory(item as CommunityStory))
      .filter((item): item is CommunityStory => item !== null);
  } catch {
    return [];
  }
}

export function writeLocalCommunityStories(stories: CommunityStory[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(stories));
}

export function mergeStories(
  base: Interview[],
  community: CommunityStory[],
): Interview[] {
  const seen = new Set(base.map((item) => item.id));
  const extras = community.filter((item) => !seen.has(item.id));
  return [...base, ...extras];
}
