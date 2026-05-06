/** แถว Space สำหรับ UI — จาก GET /team/{team_id}/space → spaces[] */

export type ClickupSpaceRow = {
  id: string;
  name: string;
  /** ClickUp ไม่มี project key แบบ Jira — สร้างจากชื่อเพื่อใช้โชว์ในตาราง */
  key: string;
  owner: string;
  status: "Active" | "Archived";
};

function deriveSpaceKey(name: string): string {
  const words = name.split(/[\s\-_/]+/).filter(Boolean);
  if (words.length === 0) return "—";
  const acronym = words
    .slice(0, 4)
    .map((w) => (w[0] ? w[0]!.toUpperCase() : ""))
    .join("");
  if (acronym.length >= 2) return acronym.slice(0, 8);
  const w0 = words[0]!;
  return w0.slice(0, 6).toUpperCase();
}

function pickOwner(o: Record<string, unknown>): string {
  const owner = o.owner;
  if (owner && typeof owner === "object") {
    const u = owner as Record<string, unknown>;
    const n =
      [u.username, u.email]
        .map((x) => (typeof x === "string" ? x.trim() : ""))
        .find(Boolean) ?? "";
    if (n) return n;
  }
  const owners = o.owners;
  if (Array.isArray(owners) && owners[0] && typeof owners[0] === "object") {
    const u = owners[0] as Record<string, unknown>;
    const n =
      [u.username, u.email]
        .map((x) => (typeof x === "string" ? x.trim() : ""))
        .find(Boolean) ?? "";
    if (n) return n;
  }
  return "—";
}

function mapOneSpace(s: unknown): ClickupSpaceRow | null {
  if (!s || typeof s !== "object") return null;
  const o = s as Record<string, unknown>;
  const id = o.id != null ? String(o.id) : "";
  if (!id) return null;
  const name = typeof o.name === "string" && o.name.trim() ? o.name : "Unnamed";
  const archived = o.archived === true;
  return {
    id,
    name,
    key: deriveSpaceKey(name),
    owner: pickOwner(o),
    status: archived ? "Archived" : "Active",
  };
}

export function mapClickupSpacesPayload(data: unknown): ClickupSpaceRow[] {
  if (!data || typeof data !== "object") return [];
  const spaces = (data as { spaces?: unknown }).spaces;
  if (!Array.isArray(spaces)) return [];
  const out: ClickupSpaceRow[] = [];
  for (const item of spaces) {
    const row = mapOneSpace(item);
    if (row) out.push(row);
  }
  return out;
}
