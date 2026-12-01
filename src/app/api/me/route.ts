import { NextResponse } from "next/server";
import { resolveViewer } from "@/lib/story-auth";

export async function GET(request: Request) {
  const viewer = await resolveViewer(request);
  return NextResponse.json(
    {
      signedIn: Boolean(viewer),
      name: viewer?.name ?? null,
      canModerate: Boolean(viewer?.canModerate),
    },
    { headers: { "cache-control": "private, no-store" } },
  );
}
