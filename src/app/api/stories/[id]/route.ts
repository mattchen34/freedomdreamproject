import { NextResponse } from "next/server";
import { hasSharedDatabase, sql } from "@/lib/db";
import { canMutateStory, resolveViewer } from "@/lib/story-auth";
import { normalizeCommunityStory } from "@/lib/stories";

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

type Params = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, { params }: Params) {
  const viewer = await resolveViewer(request);
  if (!viewer) {
    return NextResponse.json(
      { error: "Sign in to edit a pin." },
      { status: 401, headers: { "cache-control": "private, no-store" } },
    );
  }

  const { id } = await params;
  const existing = await sql<StoryRow>(
    `select id, name, place, country, lat, lng, background, traditions,
            missing_from_history, takeaway, is_anonymous, created_at, owner_sub
     from community_stories where id = $1 limit 1`,
    [id],
  );
  const row = existing[0];
  if (!row) {
    return NextResponse.json(
      { error: "Pin not found." },
      { status: 404, headers: { "cache-control": "private, no-store" } },
    );
  }
  if (!canMutateStory(viewer, row.owner_sub)) {
    return NextResponse.json(
      { error: "You can only edit your own pins." },
      { status: 403, headers: { "cache-control": "private, no-store" } },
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
    id: row.id,
  });
  if (!story) {
    return NextResponse.json(
      {
        error:
          "A country, your story background, and a pin location are required.",
      },
      { status: 400, headers: { "cache-control": "private, no-store" } },
    );
  }

  try {
    await sql(
      `update community_stories set
         name = $2,
         place = $3,
         country = $4,
         lat = $5,
         lng = $6,
         background = $7,
         traditions = $8,
         missing_from_history = $9,
         takeaway = $10,
         is_anonymous = $11
       where id = $1`,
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
      ],
    );
    return NextResponse.json(
      {
        story: { ...story, canEdit: true, canDelete: true },
        shared: hasSharedDatabase(),
      },
      { headers: { "cache-control": "private, no-store" } },
    );
  } catch (error) {
    console.error("stories PATCH failed", error);
    return NextResponse.json(
      { error: "Could not update the story." },
      { status: 500, headers: { "cache-control": "private, no-store" } },
    );
  }
}

export async function DELETE(request: Request, { params }: Params) {
  const viewer = await resolveViewer(request);
  if (!viewer) {
    return NextResponse.json(
      { error: "Sign in to delete a pin." },
      { status: 401, headers: { "cache-control": "private, no-store" } },
    );
  }

  const { id } = await params;
  const existing = await sql<StoryRow>(
    `select id, owner_sub from community_stories where id = $1 limit 1`,
    [id],
  );
  const row = existing[0];
  if (!row) {
    return NextResponse.json(
      { error: "Pin not found." },
      { status: 404, headers: { "cache-control": "private, no-store" } },
    );
  }
  if (!canMutateStory(viewer, row.owner_sub)) {
    return NextResponse.json(
      { error: "You can only delete your own pins." },
      { status: 403, headers: { "cache-control": "private, no-store" } },
    );
  }

  try {
    await sql(`delete from community_stories where id = $1`, [id]);
    return NextResponse.json(
      { ok: true, shared: hasSharedDatabase() },
      { headers: { "cache-control": "private, no-store" } },
    );
  } catch (error) {
    console.error("stories DELETE failed", error);
    return NextResponse.json(
      { error: "Could not delete the story." },
      { status: 500, headers: { "cache-control": "private, no-store" } },
    );
  }
}
