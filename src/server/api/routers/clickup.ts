import {
  extractTeamName,
  mapClickupTeamPayloadToMembers,
  type ClickupWorkspaceMember,
} from "~/server/api/lib/clickupMembers";
import {
  mapClickupSpacesPayload,
  type ClickupSpaceRow,
} from "~/server/api/lib/clickupSpaces";
import { createTRPCRouter, publicProcedure } from "~/server/api/trpc";
import { env } from "~/env";
import { z } from "zod";

const CLICKUP_API = "https://api.clickup.com/api/v2";

export type ClickupTeamPayload =
  | { kind: "ok"; data: unknown }
  | { kind: "skipped"; message: string }
  | { kind: "error"; status: number; body: string };

export type ClickupTeamMembersPayload =
  | { kind: "ok"; teamName: string; members: ClickupWorkspaceMember[] }
  | { kind: "skipped"; message: string }
  | { kind: "error"; status: number; body: string };

export type ClickupTeamSpacesPayload =
  | { kind: "ok"; teamName: string; spaces: ClickupSpaceRow[] }
  | { kind: "skipped"; message: string }
  | { kind: "error"; status: number; body: string };

type ClickupTaskOverviewRow = {
  id: string;
  name: string;
  spaceName: string;
  status: string;
  assignees: string;
  estimatePoint: number;
  actualPoint: number;
  dueDate: string | null;
  url: string | null;
};

export type ClickupPersonTaskOverviewPayload =
  | {
    kind: "ok";
    filters: {
      assigneeId: string;
      spaceId: string;
      month: number | "all";
      year: number | "all";
    };
    summary: {
      totalEstimatePoint: number;
      totalActualPoint: number;
      taskCount: number;
    };
    tasks: ClickupTaskOverviewRow[];
  }
  | { kind: "skipped"; message: string }
  | { kind: "error"; status: number; body: string };

export type ClickupSyncToDbPayload =
  | {
    kind: "ok";
    teamName: string;
    synced: {
      users: number;
      spaces: number;
      tasks: number;
      logs: number;
    };
    filters: {
      dateFrom: string;
      dateTo: string;
    };
  }
  | { kind: "skipped"; message: string }
  | { kind: "error"; status: number; body: string };

export type ClickupSaveUserScopePayload = {
  kind: "ok";
  saved: number;
};

export type ClickupSaveSpaceScopePayload = {
  kind: "ok";
  saved: number;
};

export type ClickupReplaceUserScopePayload = {
  kind: "ok";
  replaced: number;
};

export type ClickupReplaceSpaceScopePayload = {
  kind: "ok";
  replaced: number;
};

async function fetchClickupTeamJson(): Promise<
  | { ok: true; data: unknown }
  | { ok: false; skipped?: string; status?: number; body?: string }
> {
  const token = env.CLICKUP_API_TOKEN;
  const teamId = env.CLICKUP_TEAM_ID;
  if (!token?.trim() || !teamId?.trim()) {
    return {
      ok: false,
      skipped:
        "ตั้งค่า CLICKUP_API_TOKEN และ CLICKUP_TEAM_ID ใน .env ก่อนเรียก API",
    };
  }

  const res = await fetch(`${CLICKUP_API}/team/${encodeURIComponent(teamId)}`, {
    method: "GET",
    headers: {
      Authorization: token.trim(),
      "Content-Type": "application/json",
    },
    cache: "no-store",
  });

  const text = await res.text();
  if (!res.ok) {
    return { ok: false, status: res.status, body: text };
  }
  try {
    return { ok: true, data: JSON.parse(text) as unknown };
  } catch {
    return { ok: false, status: res.status, body: text };
  }
}

async function fetchClickupSpacesJson(): Promise<
  | { ok: true; data: unknown }
  | { ok: false; skipped?: string; status?: number; body?: string }
> {
  const token = env.CLICKUP_API_TOKEN;
  const teamId = env.CLICKUP_TEAM_ID;
  if (!token?.trim() || !teamId?.trim()) {
    return {
      ok: false,
      skipped:
        "ตั้งค่า CLICKUP_API_TOKEN และ CLICKUP_TEAM_ID ใน .env ก่อนเรียก API",
    };
  }

  const res = await fetch(
    `${CLICKUP_API}/team/${encodeURIComponent(teamId)}/space`,
    {
      method: "GET",
      headers: {
        Authorization: token.trim(),
        "Content-Type": "application/json",
      },
      cache: "no-store",
    },
  );

  const text = await res.text();
  if (!res.ok) {
    return { ok: false, status: res.status, body: text };
  }
  try {
    return { ok: true, data: JSON.parse(text) as unknown };
  } catch {
    return { ok: false, status: res.status, body: text };
  }
}

async function fetchClickupTeamTasksJson(opts: {
  assigneeId: string;
  spaceId?: string;
  dueDateStart?: number;
  dueDateEnd?: number;
  page: number;
}): Promise<
  | { ok: true; data: unknown }
  | { ok: false; skipped?: string; status?: number; body?: string }
> {
  const token = env.CLICKUP_API_TOKEN;
  const teamId = env.CLICKUP_TEAM_ID;
  if (!token?.trim() || !teamId?.trim()) {
    return {
      ok: false,
      skipped:
        "ตั้งค่า CLICKUP_API_TOKEN และ CLICKUP_TEAM_ID ใน .env ก่อนเรียก API",
    };
  }

  const qs = new URLSearchParams();
  qs.set("include_closed", "true");
  qs.set("subtasks", "true");
  if (typeof opts.dueDateStart === "number") {
    qs.set("due_date_gt", String(opts.dueDateStart));
  }
  if (typeof opts.dueDateEnd === "number") {
    qs.set("due_date_lt", String(opts.dueDateEnd));
  }
  qs.set("page", String(opts.page));
  qs.append("assignees[]", opts.assigneeId);
  if (opts.spaceId && opts.spaceId !== "all") {
    qs.append("space_ids[]", opts.spaceId);
  }

  const res = await fetch(
    `${CLICKUP_API}/team/${encodeURIComponent(teamId)}/task?${qs.toString()}`,
    {
      method: "GET",
      headers: {
        Authorization: token.trim(),
        "Content-Type": "application/json",
      },
      cache: "no-store",
    },
  );

  const text = await res.text();
  if (!res.ok) return { ok: false, status: res.status, body: text };
  try {
    return { ok: true, data: JSON.parse(text) as unknown };
  } catch {
    return { ok: false, status: res.status, body: text };
  }
}

function toNum(v: unknown): number {
  if (typeof v === "number") return Number.isFinite(v) ? v : 0;
  if (typeof v === "string") {
    const n = Number(v);
    return Number.isFinite(n) ? n : 0;
  }
  return 0;
}

function extractEstimatePoint(task: Record<string, unknown>): number {
  const fields = task.custom_fields;
  if (!Array.isArray(fields)) return 0;
  for (const item of fields) {
    if (!item || typeof item !== "object") continue;
    const f = item as Record<string, unknown>;
    const name =
      typeof f.name === "string" ? f.name.trim().toLowerCase() : "";
    if (name === "sprint points" || name === "estimate mds") {
      return toNum(f.value);
    }
  }
  return 0;
}

function extractActualPoint(task: Record<string, unknown>): number {
  const fields = task.custom_fields;
  if (Array.isArray(fields)) {
    for (const item of fields) {
      if (!item || typeof item !== "object") continue;
      const f = item as Record<string, unknown>;
      const name =
        typeof f.name === "string" ? f.name.trim().toLowerCase() : "";
      if (name === "point actual") return toNum(f.value);
    }
  }
  const timeSpentMs = toNum(task.time_spent);
  const md = timeSpentMs / (1000 * 60 * 60 * 8);
  return Number.isFinite(md) ? md : 0;
}

function pickTaskDateIso(task: Record<string, unknown>): string | null {
  const due = toNum(task.due_date);
  const created = toNum(task.date_created);
  const ts = due || created;
  if (!ts) return null;
  const d = new Date(ts);
  if (Number.isNaN(d.getTime())) return null;
  return d.toISOString();
}

function toDateOrNull(ms: unknown): Date | null {
  const n = toNum(ms);
  if (!n) return null;
  const d = new Date(n);
  return Number.isNaN(d.getTime()) ? null : d;
}

function pickStartDate(task: Record<string, unknown>): Date | null {
  // clickup: start_date เป็น string ms หรือ null
  return toDateOrNull(task.start_date);
}

function pickDueDate(task: Record<string, unknown>): Date | null {
  return toDateOrNull(task.due_date);
}

function pickPriority(task: Record<string, unknown>): string | null {
  const p = task.priority;
  if (p && typeof p === "object") {
    const o = p as Record<string, unknown>;
    if (typeof o.priority === "string" && o.priority.trim()) return o.priority;
    if (typeof o.name === "string" && o.name.trim()) return o.name;
  }
  if (typeof p === "string" && p.trim()) return p;
  return null;
}

function mapTaskRows(data: unknown): ClickupTaskOverviewRow[] {
  if (!data || typeof data !== "object") return [];
  const tasks = (data as { tasks?: unknown }).tasks;
  if (!Array.isArray(tasks)) return [];
  const out: ClickupTaskOverviewRow[] = [];
  for (const t of tasks) {
    if (!t || typeof t !== "object") continue;
    const task = t as Record<string, unknown>;
    const id = task.id != null ? String(task.id) : "";
    if (!id) continue;
    const name =
      typeof task.name === "string" && task.name.trim() ? task.name : "Untitled";
    const statusObj =
      task.status && typeof task.status === "object"
        ? (task.status as Record<string, unknown>)
        : null;
    const status =
      statusObj && typeof statusObj.status === "string"
        ? statusObj.status
        : "unknown";
    const spaceObj =
      task.space && typeof task.space === "object"
        ? (task.space as Record<string, unknown>)
        : null;
    const spaceName =
      spaceObj && typeof spaceObj.name === "string" ? spaceObj.name : "-";
    const assignees = Array.isArray(task.assignees)
      ? task.assignees
        .map((a) => {
          if (!a || typeof a !== "object") return "";
          const x = a as Record<string, unknown>;
          return typeof x.username === "string"
            ? x.username
            : typeof x.email === "string"
              ? x.email
              : "";
        })
        .filter(Boolean)
        .join(", ")
      : "-";
    out.push({
      id,
      name,
      spaceName,
      status,
      assignees: assignees || "-",
      estimatePoint: extractEstimatePoint(task),
      actualPoint: extractActualPoint(task),
      dueDate: pickTaskDateIso(task),
      url: typeof task.url === "string" ? task.url : null,
    });
  }
  return out;
}


export const clickupRouter = createTRPCRouter({
  getTeamRaw: publicProcedure.query(async (): Promise<ClickupTeamPayload> => {
    const r = await fetchClickupTeamJson();
    if (!r.ok) {
      if (r.skipped) return { kind: "skipped", message: r.skipped };
      return {
        kind: "error",
        status: r.status ?? 0,
        body: r.body ?? "",
      };
    }
    return { kind: "ok", data: r.data };
  }),

  getTeamMembers: publicProcedure.query(
    async (): Promise<ClickupTeamMembersPayload> => {
      const r = await fetchClickupTeamJson();
      if (!r.ok) {
        if (r.skipped) return { kind: "skipped", message: r.skipped };
        return {
          kind: "error",
          status: r.status ?? 0,
          body: r.body ?? "",
        };
      }
      const teamName = extractTeamName(r.data);
      const members = mapClickupTeamPayloadToMembers(r.data);
      return { kind: "ok", teamName, members };
    },
  ),

  /** รายการ Space (Project) ใน workspace — GET /team/{id}/space */
  getTeamSpaces: publicProcedure.query(
    async (): Promise<ClickupTeamSpacesPayload> => {
      const [teamR, spaceR] = await Promise.all([
        fetchClickupTeamJson(),
        fetchClickupSpacesJson(),
      ]);

      if (!teamR.ok) {
        if (teamR.skipped) return { kind: "skipped", message: teamR.skipped };
        return {
          kind: "error",
          status: teamR.status ?? 0,
          body: teamR.body ?? "",
        };
      }
      if (!spaceR.ok) {
        if (spaceR.skipped) return { kind: "skipped", message: spaceR.skipped };
        return {
          kind: "error",
          status: spaceR.status ?? 0,
          body: spaceR.body ?? "",
        };
      }

      const teamName = extractTeamName(teamR.data);
      const spaces = mapClickupSpacesPayload(spaceR.data);
      return { kind: "ok", teamName, spaces };
    },
  ),

  saveUserScope: publicProcedure
    .input(
      z.object({
        users: z
          .array(
            z.object({
              id: z.string().min(1),
              name: z.string().min(1),
              role: z.string(),
              team: z.string(),
              status: z.string(),
            }),
          )
          .min(1),
      }),
    )
    .mutation(async ({ ctx, input }): Promise<ClickupSaveUserScopePayload> => {
      for (const u of input.users) {
        await ctx.db.mstUser.upsert({
          where: { id: u.id },
          create: {
            id: u.id,
            name: u.name,
            role: u.role || null,
            company: u.team || null,
            status: u.status || "Active",
          },
          update: {
            name: u.name,
            role: u.role || null,
            company: u.team || null,
            status: u.status || "Active",
          },
        });
      }
      return {
        kind: "ok",
        saved: input.users.length,
      };
    }),

  saveSpaceScope: publicProcedure
    .input(
      z.object({
        spaces: z
          .array(
            z.object({
              id: z.string().min(1),
              name: z.string().min(1),
              key: z.string(),
              owner: z.string(),
              status: z.string(),
            }),
          )
          .min(1),
      }),
    )
    .mutation(async ({ ctx, input }): Promise<ClickupSaveSpaceScopePayload> => {
      for (const s of input.spaces) {
        await ctx.db.mstSpace.upsert({
          where: { id: s.id },
          create: {
            id: s.id,
            name: s.name,
            key: s.key || null,
            owner: s.owner || null,
            status: s.status || "Active",
          },
          update: {
            name: s.name,
            key: s.key || null,
            owner: s.owner || null,
            status: s.status || "Active",
          },
        });
      }
      return {
        kind: "ok",
        saved: input.spaces.length,
      };
    }),

  replaceUserScope: publicProcedure
    .input(
      z.object({
        users: z
          .array(
            z.object({
              id: z.string().min(1),
              name: z.string().min(1),
              role: z.string(),
              team: z.string(),
              status: z.string(),
            }),
          )
          .min(1),
      }),
    )
    .mutation(async ({ ctx, input }): Promise<ClickupReplaceUserScopePayload> => {
      await ctx.db.mstUser.deleteMany({});

      for (const u of input.users) {
        await ctx.db.mstUser.upsert({
          where: { id: u.id },
          create: {
            id: u.id,
            name: u.name,
            role: u.role || null,
            company: u.team || null,
            status: u.status || "Active",
          },
          update: {
            name: u.name,
            role: u.role || null,
            company: u.team || null,
            status: u.status || "Active",
          },
        });
      }
      return {
        kind: "ok",
        replaced: input.users.length,
      };
    }),

  replaceSpaceScope: publicProcedure
    .input(
      z.object({
        spaces: z
          .array(
            z.object({
              id: z.string().min(1),
              name: z.string().min(1),
              key: z.string(),
              owner: z.string(),
              status: z.string(),
            }),
          )
          .min(1),
      }),
    )
    .mutation(async ({ ctx, input }): Promise<ClickupReplaceSpaceScopePayload> => {
      await ctx.db.mstSpace.deleteMany({});

      for (const s of input.spaces) {
        await ctx.db.mstSpace.upsert({
          where: { id: s.id },
          create: {
            id: s.id,
            name: s.name,
            key: s.key || null,
            owner: s.owner || null,
            status: s.status || "Active",
          },
          update: {
            name: s.name,
            key: s.key || null,
            owner: s.owner || null,
            status: s.status || "Active",
          },
        });
      }
      return {
        kind: "ok",
        replaced: input.spaces.length,
      };
    }),

  getPersonTaskOverview: publicProcedure
    .input(
      z.object({
        assigneeId: z.string().min(1),
        spaceId: z.string().min(1),
        month: z.union([z.literal("all"), z.number().int().min(1).max(12)]),
        year: z.union([z.literal("all"), z.number().int().min(2000).max(2100)]),
      }),
    )
    .query(async ({ input }): Promise<ClickupPersonTaskOverviewPayload> => {
      let rangeStart: number | undefined;
      let rangeEnd: number | undefined;
      if (input.year !== "all") {
        if (input.month === "all") {
          rangeStart = Date.UTC(input.year, 0, 1, 0, 0, 0, 0);
          rangeEnd = Date.UTC(input.year + 1, 0, 1, 0, 0, 0, 0) - 1;
        } else {
          rangeStart = Date.UTC(input.year, input.month - 1, 1, 0, 0, 0, 0);
          rangeEnd = Date.UTC(input.year, input.month, 1, 0, 0, 0, 0) - 1;
        }
      }

      const rows: ClickupTaskOverviewRow[] = [];
      const MAX_PAGES = 10;
      for (let page = 0; page < MAX_PAGES; page += 1) {
        const r = await fetchClickupTeamTasksJson({
          assigneeId: input.assigneeId,
          spaceId: input.spaceId === "all" ? undefined : input.spaceId,
          dueDateStart: rangeStart,
          dueDateEnd: rangeEnd,
          page,
        });
        if (!r.ok) {
          if (r.skipped) return { kind: "skipped", message: r.skipped };
          return {
            kind: "error",
            status: r.status ?? 0,
            body: r.body ?? "",
          };
        }
        const mapped = mapTaskRows(r.data);
        rows.push(...mapped);
        if (mapped.length === 0) break;
      }

      const uniqueMap = new Map<string, ClickupTaskOverviewRow>();
      for (const row of rows) uniqueMap.set(row.id, row);
      const tasks = [...uniqueMap.values()].sort((a, b) => {
        const aT = a.dueDate ? new Date(a.dueDate).getTime() : 0;
        const bT = b.dueDate ? new Date(b.dueDate).getTime() : 0;
        return aT - bT;
      });
      const totalEstimatePoint = tasks.reduce(
        (sum, t) => sum + t.estimatePoint,
        0,
      );
      const totalActualPoint = tasks.reduce((sum, t) => sum + t.actualPoint, 0);

      return {
        kind: "ok",
        filters: {
          assigneeId: input.assigneeId,
          spaceId: input.spaceId,
          month: input.month,
          year: input.year,
        },
        summary: {
          totalEstimatePoint,
          totalActualPoint,
          taskCount: tasks.length,
        },
        tasks,
      };
    }),

  /** Sync: users + spaces + tasks → MST_* tables, log → MST_INT */
  syncToDb: publicProcedure
    .input(
      z.object({
        dateFrom: z.string().default(""),
        dateTo: z.string().default(""),
        userId: z.string().default("all"),
        spaceId: z.string().default("all"),
        maxPagesPerUser: z.number().int().min(1).max(50).default(10),
      }),
    )
    .mutation(async ({ ctx, input }): Promise<ClickupSyncToDbPayload> => {
      const [teamR, spaceR] = await Promise.all([
        fetchClickupTeamJson(),
        fetchClickupSpacesJson(),
      ]);
      if (!teamR.ok) {
        if (teamR.skipped) return { kind: "skipped", message: teamR.skipped };
        return { kind: "error", status: teamR.status ?? 0, body: teamR.body ?? "" };
      }
      if (!spaceR.ok) {
        if (spaceR.skipped) return { kind: "skipped", message: spaceR.skipped };
        return { kind: "error", status: spaceR.status ?? 0, body: spaceR.body ?? "" };
      }

      const teamName = extractTeamName(teamR.data);
      const members = mapClickupTeamPayloadToMembers(teamR.data);
      const spaces = mapClickupSpacesPayload(spaceR.data);

      const scopedUsers = await ctx.db.$queryRaw<Array<{ id: string }>>`
        SELECT "id"
        FROM "MST_USER"
      `;
      const scopedUserIds = new Set(scopedUsers.map((u) => u.id));
      const effectiveMembers =
        scopedUserIds.size > 0
          ? members.filter((m) => scopedUserIds.has(m.id) && (input.userId === "all" || m.id === input.userId))
          : members.filter((m) => input.userId === "all" || m.id === input.userId);

      const scopedSpaces = await ctx.db.$queryRaw<Array<{ id: string }>>`
        SELECT "id"
        FROM "MST_SPACE"
      `;
      const scopedSpaceIds = new Set(scopedSpaces.map((s) => s.id));
      const effectiveSpaces =
        scopedSpaceIds.size > 0
          ? spaces.filter((s) => scopedSpaceIds.has(s.id) && (input.spaceId === "all" || s.id === input.spaceId))
          : spaces.filter((s) => input.spaceId === "all" || s.id === input.spaceId);

      // upsert users
      for (const u of effectiveMembers) {
        await ctx.db.mstUser.upsert({
          where: { id: u.id },
          create: {
            id: u.id,
            name: u.name,
            role: u.role,
            company: u.team,
            status: u.status,
          },
          update: {
            name: u.name,
            role: u.role,
            company: u.team,
            status: u.status,
          },
        });
      }

      // upsert spaces
      for (const s of effectiveSpaces) {
        await ctx.db.mstSpace.upsert({
          where: { id: s.id },
          create: {
            id: s.id,
            name: s.name,
            key: s.key,
            owner: s.owner,
            status: s.status,
          },
          update: {
            name: s.name,
            key: s.key,
            owner: s.owner,
            status: s.status,
          },
        });
      }

      // time filter
      let dueDateStart: number | undefined;
      let dueDateEnd: number | undefined;
      if (input.dateFrom && input.dateFrom.trim() !== "") {
        const d = new Date(input.dateFrom);
        if (!isNaN(d.getTime())) {
          dueDateStart = Date.UTC(d.getFullYear(), d.getMonth(), d.getDate(), 0, 0, 0, 0);
        }
      }
      if (input.dateTo && input.dateTo.trim() !== "") {
        const d = new Date(input.dateTo);
        if (!isNaN(d.getTime())) {
          dueDateEnd = Date.UTC(d.getFullYear(), d.getMonth(), d.getDate(), 23, 59, 59, 999);
        }
      }

      // Clear existing tasks within the requested range before syncing
      const deleteWhere: any = {};
      if (input.userId !== "all") {
        deleteWhere.assigneeId = input.userId;
      } else if (effectiveMembers.length > 0) {
        deleteWhere.assigneeId = { in: effectiveMembers.map((m) => m.id) };
      }

      if (input.spaceId !== "all") {
        deleteWhere.spaceId = input.spaceId;
      } else if (effectiveSpaces.length > 0) {
        deleteWhere.spaceId = { in: effectiveSpaces.map((s) => s.id) };
      }

      if (dueDateStart !== undefined || dueDateEnd !== undefined) {
        deleteWhere.dueDate = {};
        if (dueDateStart !== undefined) deleteWhere.dueDate.gte = new Date(dueDateStart);
        if (dueDateEnd !== undefined) deleteWhere.dueDate.lte = new Date(dueDateEnd);
      }
      
      await ctx.db.mstTask.deleteMany({ where: deleteWhere });

      let taskUpserts = 0;
      let logRows = 0;

      for (const u of effectiveMembers) {
        const allRows: Record<string, unknown>[] = [];

        for (let page = 0; page < input.maxPagesPerUser; page += 1) {
          const r = await fetchClickupTeamTasksJson({
            assigneeId: u.id,
            // ดึง space ตามที่ระบุ (ถ้า all ก็ปล่อย undefined)
            spaceId: input.spaceId === "all" ? undefined : input.spaceId,
            dueDateStart,
            dueDateEnd,
            page,
          });
          if (!r.ok) {
            if (r.skipped) return { kind: "skipped", message: r.skipped };
            return { kind: "error", status: r.status ?? 0, body: r.body ?? "" };
          }

          const data = r.data;
          if (!data || typeof data !== "object") break;
          const tasks = (data as { tasks?: unknown }).tasks;
          if (!Array.isArray(tasks) || tasks.length === 0) break;
          for (const t of tasks) {
            if (t && typeof t === "object") allRows.push(t as Record<string, unknown>);
          }
        }

        const unique = new Map<string, Record<string, unknown>>();
        for (const t of allRows) {
          const id = t.id != null ? String(t.id) : "";
          if (id) unique.set(id, t);
        }

        for (const t of unique.values()) {
          const id = t.id != null ? String(t.id) : "";
          if (!id) continue;
          const taskName =
            typeof t.name === "string" && t.name.trim() ? t.name : "Untitled";
          const spaceObj =
            t.space && typeof t.space === "object"
              ? (t.space as Record<string, unknown>)
              : null;
          const spaceId =
            spaceObj && spaceObj.id != null ? String(spaceObj.id) : null;
          const spaceName =
            spaceObj && typeof spaceObj.name === "string" ? spaceObj.name : null;

          const statusObj =
            t.status && typeof t.status === "object"
              ? (t.status as Record<string, unknown>)
              : null;
          const status =
            statusObj && typeof statusObj.status === "string"
              ? statusObj.status
              : null;

          const estimatePoint = extractEstimatePoint(t);
          const actualPoint = extractActualPoint(t);
          const timeTrackedMs = toNum(t.time_spent);
          const url = typeof t.url === "string" ? t.url : null;

          if (spaceId && scopedSpaceIds.size > 0 && !scopedSpaceIds.has(spaceId)) {
            continue;
          }

          await ctx.db.mstTask.upsert({
            where: { id },
            create: {
              id,
              taskName,
              assignee: u.name,
              assigneeId: u.id,
              spaceId: spaceId ?? undefined,
              startDate: pickStartDate(t) ?? undefined,
              dueDate: pickDueDate(t) ?? undefined,
              priority: pickPriority(t) ?? undefined,
              status: status ?? undefined,
              actualPoint,
              estimatePoint,
              timeTrackedMs: Math.trunc(timeTrackedMs),
              url,
            },
            update: {
              taskName,
              assignee: u.name,
              assigneeId: u.id,
              spaceId: spaceId ?? undefined,
              startDate: pickStartDate(t) ?? undefined,
              dueDate: pickDueDate(t) ?? undefined,
              priority: pickPriority(t) ?? undefined,
              status: status ?? undefined,
              actualPoint,
              estimatePoint,
              timeTrackedMs: Math.trunc(timeTrackedMs),
              url,
            },
          });
          taskUpserts += 1;

          // ensure space master exists (ถ้า space ไม่อยู่ใน /team/{id}/space response)
          if (spaceId && spaceName) {
            await ctx.db.mstSpace.upsert({
              where: { id: spaceId },
              create: {
                id: spaceId,
                name: spaceName,
                status: "Active",
              },
              update: {
                name: spaceName,
              },
            });
          }
        }

        await ctx.db.mstInt.create({
          data: {
            userId: u.id,
            userName: u.name,
            month: null, // deprecated
            year: null, // deprecated
            recordCount: unique.size,
            note: `syncToDb (from ${input.dateFrom || 'all'} to ${input.dateTo || 'all'})`,
          },
        });
        logRows += 1;
      }

      return {
        kind: "ok",
        teamName,
        filters: { dateFrom: input.dateFrom, dateTo: input.dateTo },
        synced: {
          users: effectiveMembers.length,
          spaces: effectiveSpaces.length,
          tasks: taskUpserts,
          logs: logRows,
        },
      };
    }),
});
