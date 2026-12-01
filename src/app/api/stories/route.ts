import { NextResponse } from "next/server";
import { hasSharedDatabase, sql } from "@/lib/db";
import { canMutateStory, resolveViewer } from "@/lib/story-auth";
import {
  normalizeCommunityStory,
  type CommunityStory,
} from "@/lib/stories";

type StoryRow = {
  id: string;
  name: string;
  place: string;
  country: string;
  lat: number;
  lng: number;
  background: string;
  traditions: string;
  missing_from_history: string;
  takeaway: string;
  is_anonymous: boolean;
  created_at: string | Date;
  owner_sub: string | null;
};

function rowToStory(
  row: StoryRow,
  viewer: Awaited<ReturnType<typeof resolveViewer>>,
): CommunityStory {
  const mutable = canMutateStory(viewer, row.owner_sub);
  return {
    id: row.id,
    name: row.name,
    place: row.place,
    country: row.country,
    lat: Number(row.lat),
    lng: Number(row.lng),
    background: row.background,
    traditions: row.traditions,
    missingFromHistory: row.missing_from_history,
    takeaway: row.takeaway,
    kind: "community",
    isAnonymous: row.is_anonymous,
    createdAt:
      typeof row.created_at === "string"
        ? row.created_at
        : row.created_at.toISOString(),
    canEdit: mutable,
    canDelete: mutable,
  };
}

export async function GET(request: Request) {
  const viewer = await resolveViewer(request);
  try {
    const rows = await sql<StoryRow>(
      `select id, name, place, country, lat, lng, background, traditions,
              missing_from_history, takeaway, is_anonymous, created_at, owner_sub
       from community_stories
       order by created_at desc
       limit 200`,
    );
    return NextResponse.json(
      {
        stories: rows.map((row) => rowToStory(row, viewer)),
        shared: hasSharedDatabase(),
        canModerate: Boolean(viewer?.canModerate),
      },
      { headers: { "cache-control": "private, no-store" } },
    );
  } catch (error) {
    console.error("stories GET failed", error);
    return NextResponse.json(
      {
        stories: [],
        shared: hasSharedDatabase(),
        canModerate: Boolean(viewer?.canModerate),
        error: "Could not load stories.",
      },
      { status: 500, headers: { "cache-control": "private, no-store" } },
    );
  }
}

export async function POST(request: Request) {
  const viewer = await resolveViewer(request);
  if (!viewer) {
    return NextResponse.json(
      { error: "Sign in to add a pin." },
      { status: 401, headers: { "cache-control": "private, no-store" } },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const story = normalizeCommunityStory({
    ...(body as object),
    id: `community-${crypto.randomUUID()}`,
  });
  if (!story) {
    return NextResponse.json(
      {
        error:
          "A country, your story background, and a pin location are required.",
      },
      { status: 400 },
    );
  }

  try {
    await sql(
      `insert into community_stories (
         id, name, place, country, lat, lng, background, traditions,
         missing_from_history, takeaway, is_anonymous, owner_sub
       ) values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)`,
      [
        story.id,
        story.name,
        story.place,
        story.country,
        story.lat,
        story.lng,
        story.background,
        story.traditions,
        story.missingFromHistory,
        story.takeaway,
        story.isAnonymous,
        viewer.sub,
      ],
    );
    return NextResponse.json(
      {
        story: { ...story, canEdit: true, canDelete: true },
        shared: hasSharedDatabase(),
        canModerate: viewer.canModerate,
      },
      { headers: { "cache-control": "private, no-store" } },
    );
  } catch (error) {
    console.error("stories POST failed", error);
    return NextResponse.json(
      {
        error: "Could not save the story on the server.",
        story: { ...story, canEdit: true, canDelete: true },
        shared: hasSharedDatabase(),
      },
      { status: 500, headers: { "cache-control": "private, no-store" } },
    );
  }
}
