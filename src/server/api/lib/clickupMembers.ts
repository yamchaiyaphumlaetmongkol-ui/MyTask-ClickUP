/** แถวสำหรับ UI — map จาก ClickUp GET /team/{team_id} → team.members */

export type ClickupWorkspaceMember = {
  id: string;
  name: string;
  role: string;
  team: string;
  status: "Active" | "Pending";
  profilePictureUrl: string | null;
};

const WORKSPACE_ROLE: Record<number, string> = {
  1: "Owner",
  2: "Admin",
  3: "Member",
  4: "Guest",
};

function labelRole(role: unknown): string {
  if (typeof role === "number" && WORKSPACE_ROLE[role]) {
    return WORKSPACE_ROLE[role]!;
  }
  if (typeof role === "string" && role.trim()) {
    const n = Number(role);
    if (!Number.isNaN(n) && WORKSPACE_ROLE[n]) return WORKSPACE_ROLE[n]!;
    return role;
  }
  return "Member";
}

function extractTeam(data: unknown): {
  teamName: string;
  rawMembers: unknown[];
} | null {
  if (!data || typeof data !== "object") return null;
  const root = data as Record<string, unknown>;
  const team = (root.team ?? root) as Record<string, unknown>;
  if (!team || typeof team !== "object") return null;
  const teamName =
    typeof team.name === "string" && team.name.trim()
      ? team.name
      : "Workspace";
  const rawMembers = Array.isArray(team.members) ? team.members : [];
  return { teamName, rawMembers };
}

function mapOneMember(
  entry: unknown,
  teamName: string,
): ClickupWorkspaceMember | null {
  if (!entry || typeof entry !== "object") return null;
  const row = entry as Record<string, unknown>;
  const user = row.user;
  if (!user || typeof user !== "object") return null;
  const u = user as Record<string, unknown>;
  const id = u.id != null ? String(u.id) : "";
  if (!id) return null;
  const name =
    [u.username, u.email]
      .map((v) => (typeof v === "string" ? v.trim() : ""))
      .find(Boolean) ?? "Unknown";
  const role = labelRole(u.role ?? row.role);
  const invitePending = row.invite_pending === true;
  const status: "Active" | "Pending" = invitePending ? "Pending" : "Active";
  const fromSnake =
    typeof u.profile_picture === "string" ? u.profile_picture.trim() : "";
  const fromCamel =
    typeof u.profilePicture === "string" ? u.profilePicture.trim() : "";
  const profilePictureUrl = fromSnake || fromCamel || null;
  return { id, name, role, team: teamName, status, profilePictureUrl };
}

export function mapClickupTeamPayloadToMembers(
  data: unknown,
): ClickupWorkspaceMember[] {
  const extracted = extractTeam(data);
  if (!extracted) return [];
  const out: ClickupWorkspaceMember[] = [];
  for (const m of extracted.rawMembers) {
    const row = mapOneMember(m, extracted.teamName);
    if (row) out.push(row);
  }
  return out;
}

export function extractTeamName(data: unknown): string {
  return extractTeam(data)?.teamName ?? "Workspace";
}
