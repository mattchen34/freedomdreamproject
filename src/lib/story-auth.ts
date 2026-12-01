import { getIdentity } from "../../cursor/identity";
import { sql } from "@/lib/db";

export type ViewerAuth = {
  sub: string;
  name: string;
  canModerate: boolean;
};

const CLIENT_KEY_RE = /^[a-zA-Z0-9_-]{8,80}$/;

function clientViewer(request: Request): ViewerAuth | null {
  const clientKey = request.headers.get("x-atlas-client-id")?.trim() ?? "";
  if (!CLIENT_KEY_RE.test(clientKey)) return null;
  return {
    sub: `client:${clientKey}`,
    name: "Visitor",
    canModerate: false,
  };
}

export async function resolveViewer(request: Request): Promise<ViewerAuth | null> {
  const identity = await getIdentity(request);
  if (identity.verified && identity.kind === "person") {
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

  // Vercel / public hosts have no Cursor identity header. Use a browser client id.
  return clientViewer(request);
}

export function canMutateStory(
  viewer: ViewerAuth | null,
  ownerSub: string | null | undefined,
) {
  if (!viewer) return false;
  if (viewer.canModerate) return true;
  return Boolean(ownerSub) && ownerSub === viewer.sub;
}
