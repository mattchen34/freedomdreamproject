import { getIdentity } from "../../cursor/identity";
import { sql } from "@/lib/db";

export type ViewerAuth = {
  sub: string;
  name: string;
  canModerate: boolean;
};

export async function resolveViewer(request: Request): Promise<ViewerAuth | null> {
  const identity = await getIdentity(request);
  if (!identity.verified || identity.kind !== "person") return null;

  const sub = identity.sub;
  let canModerate = false;

  if (
    identity.appVisibility === "team" &&
    "teamRole" in identity &&
    identity.teamRole === "admin"
  ) {
    canModerate = true;
  }

  try {
    const existing = await sql<{ sub: string }>(
      "select sub from atlas_moderators where sub = $1 limit 1",
      [sub],
    );
    if (existing.length > 0) {
      canModerate = true;
    } else {
      const count = await sql<{ n: number }>(
        "select count(*)::int as n from atlas_moderators",
      );
      if ((count[0]?.n ?? 0) === 0) {
        await sql("insert into atlas_moderators (sub) values ($1)", [sub]);
        canModerate = true;
      }
    }
  } catch (error) {
    console.error("moderator lookup failed", error);
  }

  return {
    sub,
    name: identity.name || "Signed-in visitor",
    canModerate,
  };
}

export function canMutateStory(
  viewer: ViewerAuth | null,
  ownerSub: string | null | undefined,
) {
  if (!viewer) return false;
  if (viewer.canModerate) return true;
  return Boolean(ownerSub) && ownerSub === viewer.sub;
}
