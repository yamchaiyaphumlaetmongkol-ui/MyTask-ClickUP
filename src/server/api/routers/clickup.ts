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
        month: number | "all";
        year: number | "all";
      };
    }
  | { kind: "skipped"; message: string }
  | { kind: "error"; status: number; body: string };

export type ClickupSaveUserScopePayload = {
  kind: "ok";
  saved: number;
  backfill: {
    users: number;
    spaces: number;
    tasks: number;
    logs: number;
  };
  range: {
    tz: "Asia/Bangkok";
    startIso: string;
    endIso: string;
  };
};

export type ClickupSaveSpaceScopePayload = {
  kind: "ok";
  saved: number;
  backfill: {
    users: number;
    spaces: number;
    tasks: number;
    logs: number;
  };
  range: {
    tz: "Asia/Bangkok";
    startIso: string;
    endIso: string;
  };
};

export type ClickupReplaceUserScopePayload = {
  kind: "ok";
  replaced: number;
  backfill: {
    users: number;
    spaces: number;
    tasks: number;
    logs: number;
  };
  range: {
    tz: "Asia/Bangkok";
    startIso: string;
    endIso: string;
  };
};

export type ClickupReplaceSpaceScopePayload = {
  kind: "ok";
  replaced: number;
  backfill: {
    users: number;
    spaces: number;
    tasks: number;
    logs: number;
  };
  range: {
    tz: "Asia/Bangkok";
    startIso: string;
    endIso: string;
  };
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
    if (name === "sprint points") {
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
    });
  }
  return out;
}

function getBangkokBackfillTwoMonthsRange(now = new Date()) {
  const tz = "Asia/Bangkok" as const;
  const offsetMs = 7 * 60 * 60 * 1000;
  const localNow = new Date(now.getTime() + offsetMs);
  const localEnd = new Date(localNow);
  localEnd.setHours(23, 59, 59, 999);
  const localStart = new Date(localEnd);
  localStart.setMonth(localStart.getMonth() - 2);
  localStart.setHours(0, 0, 0, 0);

  const dueDateStart = localStart.getTime() - offsetMs;
  const dueDateEnd = localEnd.getTime() - offsetMs;

  return {
    tz,
    dueDateStart,
    dueDateEnd,
    startIso: new Date(dueDateStart).toISOString(),
    endIso: new Date(dueDateEnd).toISOString(),
  };
}

async function syncScopedTasksByWindow(opts: {
  ctx: {
    db: {
      $transaction: Function;
      $queryRaw: Function;
      mstUser: {
        findMany: Function;
      };
      mstSpace: {
        findMany: Function;
      };
      mstTask: {
        create: Function;
        deleteMany: Function;
      };
      mstInt: {
        create: Function;
      };
    };
  };
  mstTeamId: number;
  dueDateStart: number;
  dueDateEnd: number;
  maxPagesPerUser?: number;
  note: string;
}) {
  const maxPagesPerUser = opts.maxPagesPerUser ?? 10;
  const [scopedUsers, scopedSpaces] = await Promise.all([
    opts.ctx.db.$queryRaw<Array<{ id: string; name: string }>>`
      SELECT "id", "name"
      FROM "MST_USER"
      WHERE "mstTeamId" = ${opts.mstTeamId}
    `,
    opts.ctx.db.$queryRaw<Array<{ id: string }>>`
      SELECT "id"
      FROM "MST_SPACE"
      WHERE "mstTeamId" = ${opts.mstTeamId}
    `,
  ]);

  const scopedSpaceIds = new Set(scopedSpaces.map((s: { id: string }) => s.id));
  if (scopedUsers.length === 0 || scopedSpaceIds.size === 0) {
    return {
      users: scopedUsers.length,
      spaces: scopedSpaceIds.size,
      tasks: 0,
      logs: 0,
    };
  }

  const preparedByUser: Array<{
    user: { id: string; name: string };
    tasks: Array<{
      id: string;
      taskName: string;
      assignee: string;
      assigneeId: string;
      spaceId: string;
      startDate: Date | null;
      dueDate: Date | null;
      priority: string | null;
      status: string | null;
      actualPoint: number;
      estimatePoint: number;
      timeTrackedMs: number;
    }>;
  }> = [];

  for (const u of scopedUsers as Array<{ id: string; name: string }>) {
    const allRows: Record<string, unknown>[] = [];

    for (let page = 0; page < maxPagesPerUser; page += 1) {
      const r = await fetchClickupTeamTasksJson({
        assigneeId: u.id,
        spaceId: undefined,
        dueDateStart: opts.dueDateStart,
        dueDateEnd: opts.dueDateEnd,
        page,
      });
      if (!r.ok) {
        if (r.skipped) throw new Error(r.skipped);
        throw new Error(`ClickUp task API failed (HTTP ${r.status ?? 0})`);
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

    const preparedTasks: Array<{
      id: string;
      taskName: string;
      assignee: string;
      assigneeId: string;
      spaceId: string;
      startDate: Date | null;
      dueDate: Date | null;
      priority: string | null;
      status: string | null;
      actualPoint: number;
      estimatePoint: number;
      timeTrackedMs: number;
    }> = [];

    for (const t of unique.values()) {
      const id = t.id != null ? String(t.id) : "";
      if (!id) continue;
      const taskName =
        typeof t.name === "string" && t.name.trim() ? t.name : "Untitled";
      const spaceObj =
        t.space && typeof t.space === "object"
          ? (t.space as Record<string, unknown>)
          : null;
      const spaceId = spaceObj?.id != null ? String(spaceObj.id) : null;
      const statusObj =
        t.status && typeof t.status === "object"
          ? (t.status as Record<string, unknown>)
          : null;
      const status =
        statusObj && typeof statusObj.status === "string" ? statusObj.status : null;

      if (!spaceId || !scopedSpaceIds.has(spaceId)) continue;

      preparedTasks.push({
        id,
        taskName,
        assignee: u.name,
        assigneeId: u.id,
        spaceId,
        startDate: pickStartDate(t),
        dueDate: pickDueDate(t),
        priority: pickPriority(t),
        status,
        actualPoint: extractActualPoint(t),
        estimatePoint: extractEstimatePoint(t),
        timeTrackedMs: Math.trunc(toNum(t.time_spent)),
      });
    }

    preparedByUser.push({
      user: u,
      tasks: preparedTasks,
    });
  }

  const taskInserts = preparedByUser.reduce(
    (sum, entry) => sum + entry.tasks.length,
    0,
  );
  await opts.ctx.db.$transaction(async (tx: {
    mstTask: { deleteMany: Function; createMany: Function };
    mstInt: { create: Function };
  }) => {
    await tx.mstTask.deleteMany({});

    for (const entry of preparedByUser) {
      if (entry.tasks.length > 0) {
        await tx.mstTask.createMany({
          data: entry.tasks.map((task) => ({
            id: task.id,
            taskName: task.taskName,
            assignee: task.assignee,
            assigneeId: task.assigneeId,
            spaceId: task.spaceId,
            startDate: task.startDate,
            dueDate: task.dueDate,
            priority: task.priority,
            status: task.status,
            actualPoint: task.actualPoint,
            estimatePoint: task.estimatePoint,
            timeTrackedMs: task.timeTrackedMs,
          })),
        });
      }

      await tx.mstInt.create({
        data: {
          userId: entry.user.id,
          userName: entry.user.name,
          recordCount: entry.tasks.length,
          note: opts.note,
        },
      });
    }
  }, { maxWait: 10_000, timeout: 120_000 });

  return {
    users: scopedUsers.length,
    spaces: scopedSpaceIds.size,
    tasks: taskInserts,
    logs: preparedByUser.length,
  };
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
      const teamName = "ClickUp Workspace";
      const mstTeam = await ctx.db.mstTeam.upsert({
        where: { id: 1 },
        create: { teamName },
        update: {},
      });

      for (const u of input.users) {
        await ctx.db.mstUser.upsert({
          where: { id: u.id },
          create: {
            id: u.id,
            name: u.name,
            role: u.role || null,
            company: u.team || null,
            status: u.status || "Active",
            mstTeamId: mstTeam.id,
          },
          update: {
            name: u.name,
            role: u.role || null,
            company: u.team || null,
            status: u.status || "Active",
            mstTeamId: mstTeam.id,
          },
        });
      }
      const range = getBangkokBackfillTwoMonthsRange();
      const backfill = await syncScopedTasksByWindow({
        ctx,
        mstTeamId: mstTeam.id,
        dueDateStart: range.dueDateStart,
        dueDateEnd: range.dueDateEnd,
        note: "scope-backfill-2m",
      });

      return {
        kind: "ok",
        saved: input.users.length,
        backfill,
        range: { tz: range.tz, startIso: range.startIso, endIso: range.endIso },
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
      const teamName = "ClickUp Workspace";
      const mstTeam = await ctx.db.mstTeam.upsert({
        where: { id: 1 },
        create: { teamName },
        update: {},
      });

      for (const s of input.spaces) {
        await ctx.db.mstSpace.upsert({
          where: { id: s.id },
          create: {
            id: s.id,
            name: s.name,
            key: s.key || null,
            owner: s.owner || null,
            status: s.status || "Active",
            mstTeamId: mstTeam.id,
          },
          update: {
            name: s.name,
            key: s.key || null,
            owner: s.owner || null,
            status: s.status || "Active",
            mstTeamId: mstTeam.id,
          },
        });
      }
      const range = getBangkokBackfillTwoMonthsRange();
      const backfill = await syncScopedTasksByWindow({
        ctx,
        mstTeamId: mstTeam.id,
        dueDateStart: range.dueDateStart,
        dueDateEnd: range.dueDateEnd,
        note: "scope-backfill-2m",
      });

      return {
        kind: "ok",
        saved: input.spaces.length,
        backfill,
        range: { tz: range.tz, startIso: range.startIso, endIso: range.endIso },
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
      const teamName = "ClickUp Workspace";
      const mstTeam = await ctx.db.mstTeam.upsert({
        where: { id: 1 },
        create: { teamName },
        update: {},
      });

      await ctx.db.mstUser.deleteMany({
        where: { mstTeamId: mstTeam.id },
      });

      for (const u of input.users) {
        await ctx.db.mstUser.upsert({
          where: { id: u.id },
          create: {
            id: u.id,
            name: u.name,
            role: u.role || null,
            company: u.team || null,
            status: u.status || "Active",
            mstTeamId: mstTeam.id,
          },
          update: {
            name: u.name,
            role: u.role || null,
            company: u.team || null,
            status: u.status || "Active",
            mstTeamId: mstTeam.id,
          },
        });
      }
      const range = getBangkokBackfillTwoMonthsRange();
      const backfill = await syncScopedTasksByWindow({
        ctx,
        mstTeamId: mstTeam.id,
        dueDateStart: range.dueDateStart,
        dueDateEnd: range.dueDateEnd,
        note: "scope-backfill-2m",
      });

      return {
        kind: "ok",
        replaced: input.users.length,
        backfill,
        range: { tz: range.tz, startIso: range.startIso, endIso: range.endIso },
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
      const teamName = "ClickUp Workspace";
      const mstTeam = await ctx.db.mstTeam.upsert({
        where: { id: 1 },
        create: { teamName },
        update: {},
      });

      await ctx.db.mstSpace.deleteMany({
        where: { mstTeamId: mstTeam.id },
      });

      for (const s of input.spaces) {
        await ctx.db.mstSpace.upsert({
          where: { id: s.id },
          create: {
            id: s.id,
            name: s.name,
            key: s.key || null,
            owner: s.owner || null,
            status: s.status || "Active",
            mstTeamId: mstTeam.id,
          },
          update: {
            name: s.name,
            key: s.key || null,
            owner: s.owner || null,
            status: s.status || "Active",
            mstTeamId: mstTeam.id,
          },
        });
      }
      const range = getBangkokBackfillTwoMonthsRange();
      const backfill = await syncScopedTasksByWindow({
        ctx,
        mstTeamId: mstTeam.id,
        dueDateStart: range.dueDateStart,
        dueDateEnd: range.dueDateEnd,
        note: "scope-backfill-2m",
      });

      return {
        kind: "ok",
        replaced: input.spaces.length,
        backfill,
        range: { tz: range.tz, startIso: range.startIso, endIso: range.endIso },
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
        month: z.union([z.literal("all"), z.number().int().min(1).max(12)]).default("all"),
        year: z.union([z.literal("all"), z.number().int().min(2000).max(2100)]).default("all"),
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

      const mstTeam = await ctx.db.mstTeam.upsert({
        where: { id: 1 },
        create: { teamName },
        update: { teamName },
      });

      const scopedUsers = await ctx.db.$queryRaw<Array<{ id: string }>>`
        SELECT "id"
        FROM "MST_USER"
        WHERE "mstTeamId" = ${mstTeam.id}
      `;
      const scopedUserIds = new Set(scopedUsers.map((u) => u.id));
      const effectiveMembers =
        scopedUserIds.size > 0
          ? members.filter((m) => scopedUserIds.has(m.id))
          : members;

      const scopedSpaces = await ctx.db.$queryRaw<Array<{ id: string }>>`
        SELECT "id"
        FROM "MST_SPACE"
        WHERE "mstTeamId" = ${mstTeam.id}
      `;
      const scopedSpaceIds = new Set(scopedSpaces.map((s) => s.id));
      const effectiveSpaces =
        scopedSpaceIds.size > 0
          ? spaces.filter((s) => scopedSpaceIds.has(s.id))
          : spaces;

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
            mstTeamId: mstTeam.id,
          },
          update: {
            name: u.name,
            role: u.role,
            company: u.team,
            status: u.status,
            mstTeamId: mstTeam.id,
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
            mstTeamId: mstTeam.id,
          },
          update: {
            name: s.name,
            key: s.key,
            owner: s.owner,
            status: s.status,
            mstTeamId: mstTeam.id,
          },
        });
      }

      // time filter
      let dueDateStart: number | undefined;
      let dueDateEnd: number | undefined;
      if (input.year !== "all") {
        if (input.month === "all") {
          dueDateStart = Date.UTC(input.year, 0, 1, 0, 0, 0, 0);
          dueDateEnd = Date.UTC(input.year + 1, 0, 1, 0, 0, 0, 0) - 1;
        } else {
          dueDateStart = Date.UTC(input.year, input.month - 1, 1, 0, 0, 0, 0);
          dueDateEnd = Date.UTC(input.year, input.month, 1, 0, 0, 0, 0) - 1;
        }
      }

      let taskUpserts = 0;
      let logRows = 0;

      for (const u of effectiveMembers) {
        const allRows: Record<string, unknown>[] = [];

        for (let page = 0; page < input.maxPagesPerUser; page += 1) {
          const r = await fetchClickupTeamTasksJson({
            assigneeId: u.id,
            // ดึงทุก space แล้ว map เอาทีหลัง
            spaceId: undefined,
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
                mstTeamId: mstTeam.id,
              },
              update: {
                name: spaceName,
                mstTeamId: mstTeam.id,
              },
            });
          }
        }

        await ctx.db.mstInt.create({
          data: {
            userId: u.id,
            userName: u.name,
            month: input.month === "all" ? null : input.month,
            year: input.year === "all" ? null : input.year,
            recordCount: unique.size,
            note: "syncToDb",
          },
        });
        logRows += 1;
      }

      return {
        kind: "ok",
        teamName,
        filters: { month: input.month, year: input.year },
        synced: {
          users: effectiveMembers.length,
          spaces: effectiveSpaces.length,
          tasks: taskUpserts,
          logs: logRows,
        },
      };
    }),
});
