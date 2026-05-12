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
import {
  CLICKUP_SPACE_IDS_CHUNK,
  executeClickupSyncToDb,
  extractActualPoint,
  extractEstimatePoint,
  fetchClickupSpacesJson,
  fetchClickupTeamJson,
  fetchClickupTeamTasksJson,
  toNum,
  type ClickupSyncToDbPayload,
} from "~/server/lib/clickupTaskDbSync";
import { z } from "zod";

export type { ClickupSyncToDbPayload };

export type ClickupTeamPayload =
  | { kind: "ok"; data: unknown }
  | { kind: "skipped"; message: string }
  | { kind: "error"; status: number; body: string };

export type ClickupTeamMembersPayload =
  | { kind: "ok"; teamName: string; members: (ClickupWorkspaceMember & { isInMstUser: boolean })[] }
  | { kind: "skipped"; message: string }
  | { kind: "error"; status: number; body: string };

export type ClickupTeamSpacesPayload =
  | { kind: "ok"; teamName: string; spaces: (ClickupSpaceRow & { isInMstSpace: boolean })[] }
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
  startDate: string | null;
  dueDate: string | null;
  url: string | null;
};

export type ClickupDebugTeamTasksPayload =
  | {
      kind: "ok";
      query: {
        assigneeId: string;
        assigneeName: string | null;
        spaceId: string;
        page: number;
        spaceIdsSentToApi: string[];
        spaceIdsTruncated: boolean;
        apiQueryDescription: string;
      };
      summary: {
        responseTopLevelKeys: string[];
        taskCount: number;
        firstTaskTopLevelKeys: string[] | null;
        customFieldNamesOnPage: string[];
        customFieldsInventory: Array<{
          id: string;
          name: string;
          type: string;
          valueShapes: string;
        }>;
      };
      raw: unknown;
    }
  | { kind: "skipped"; message: string }
  | { kind: "client_error"; message: string }
  | { kind: "error"; status: number; body: string };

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

function pickTaskDateIso(ts: unknown): string | null {
  const n = toNum(ts);
  if (!n) return null;
  const d = new Date(n);
  if (Number.isNaN(d.getTime())) return null;
  return d.toISOString();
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
      startDate: pickTaskDateIso(task.start_date),
      dueDate: pickTaskDateIso(task.due_date),
      url: typeof task.url === "string" ? task.url : null,
    });
  }
  return out;
}

function valueShape(v: unknown): string {
  if (v === null || v === undefined) return "nullish";
  if (typeof v === "number") return "number";
  if (typeof v === "string") return "string";
  if (typeof v === "boolean") return "boolean";
  if (Array.isArray(v)) return "array";
  if (typeof v === "object") return "object";
  return "unknown";
}

function summarizeClickupTeamTasksBody(data: unknown): {
  responseTopLevelKeys: string[];
  taskCount: number;
  firstTaskTopLevelKeys: string[] | null;
  customFieldNamesOnPage: string[];
  customFieldsInventory: Array<{
    id: string;
    name: string;
    type: string;
    valueShapes: string;
  }>;
} {
  const responseTopLevelKeys =
    data && typeof data === "object"
      ? Object.keys(data as object).sort()
      : [];
  const tasks =
    data && typeof data === "object"
      ? (data as { tasks?: unknown }).tasks
      : undefined;
  if (!Array.isArray(tasks)) {
    return {
      responseTopLevelKeys,
      taskCount: 0,
      firstTaskTopLevelKeys: null,
      customFieldNamesOnPage: [],
      customFieldsInventory: [],
    };
  }

  const nameSet = new Set<string>();
  const inv = new Map<
    string,
    { id: string; name: string; type: string; shapes: Set<string> }
  >();

  for (const t of tasks) {
    if (!t || typeof t !== "object") continue;
    const task = t as Record<string, unknown>;
    const fields = task.custom_fields;
    if (!Array.isArray(fields)) continue;
    for (const item of fields) {
      if (!item || typeof item !== "object") continue;
      const f = item as Record<string, unknown>;
      const name = typeof f.name === "string" ? f.name : "";
      const id = f.id != null ? String(f.id) : "";
      const type = typeof f.type === "string" ? f.type : "";
      const key = id || `name:${name}`;
      if (name.trim()) nameSet.add(name);
      const shape = valueShape(f.value);
      const cur = inv.get(key);
      if (cur) {
        cur.shapes.add(shape);
      } else {
        inv.set(key, {
          id,
          name,
          type,
          shapes: new Set([shape]),
        });
      }
    }
  }

  const first = tasks[0];
  const firstTaskTopLevelKeys =
    first && typeof first === "object"
      ? Object.keys(first as object).sort()
      : null;

  const customFieldsInventory = [...inv.values()]
    .map((v) => ({
      id: v.id,
      name: v.name,
      type: v.type,
      valueShapes: [...v.shapes].sort().join(" | "),
    }))
    .sort((a, b) => a.name.localeCompare(b.name, "th"));

  return {
    responseTopLevelKeys,
    taskCount: tasks.length,
    firstTaskTopLevelKeys,
    customFieldNamesOnPage: [...nameSet].sort((a, b) => a.localeCompare(b, "th")),
    customFieldsInventory,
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
    async ({ ctx }): Promise<ClickupTeamMembersPayload> => {
      const [r, existingUsers] = await Promise.all([
        fetchClickupTeamJson(),
        ctx.db.mstUser.findMany({ select: { id: true } }),
      ]);
      if (!r.ok) {
        if (r.skipped) return { kind: "skipped", message: r.skipped };
        return {
          kind: "error",
          status: r.status ?? 0,
          body: r.body ?? "",
        };
      }
      const existingIds = new Set(existingUsers.map((u) => u.id));
      const teamName = extractTeamName(r.data);
      const members = mapClickupTeamPayloadToMembers(r.data).map((m) => ({
        ...m,
        isInMstUser: existingIds.has(m.id),
      }));
      return { kind: "ok", teamName, members };
    },
  ),

  /** รายการ Space (Project) ใน workspace — GET /team/{id}/space */
  getTeamSpaces: publicProcedure.query(
    async ({ ctx }): Promise<ClickupTeamSpacesPayload> => {
      const [teamR, spaceR, existingSpaces] = await Promise.all([
        fetchClickupTeamJson(),
        fetchClickupSpacesJson(),
        ctx.db.mstSpace.findMany({ select: { id: true } }),
      ]);
      
      const existingIds = new Set(existingSpaces.map((s) => s.id));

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
      const spaces = mapClickupSpacesPayload(spaceR.data).map((s) => ({
        ...s,
        isInMstSpace: existingIds.has(s.id),
      }));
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
          ),
        userIdsToDelete: z.array(z.string()).default([]),
      }),
    )
    .mutation(async ({ ctx, input }): Promise<ClickupSaveUserScopePayload> => {
      if (input.userIdsToDelete.length > 0) {
        await ctx.db.mstUser.deleteMany({
          where: { id: { in: input.userIdsToDelete } },
        });
      }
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
          ),
        spaceIdsToDelete: z.array(z.string()).default([]),
      }),
    )
    .mutation(async ({ ctx, input }): Promise<ClickupSaveSpaceScopePayload> => {
      if (input.spaceIdsToDelete.length > 0) {
        await ctx.db.mstSpace.deleteMany({
          where: { id: { in: input.spaceIdsToDelete } },
        });
      }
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
          rangeEnd = Date.UTC(input.year + 1, 0, 1, 0, 0, 0, 0);
        } else {
          rangeStart = Date.UTC(input.year, input.month - 1, 1, 0, 0, 0, 0);
          rangeEnd = Date.UTC(input.year, input.month, 1, 0, 0, 0, 0);
        }
        // Adjust for Asia/Bangkok (UTC+7): 00:00 BKK is 17:00 Previous Day UTC
        rangeStart -= 7 * 60 * 60 * 1000;
        rangeEnd -= 7 * 60 * 60 * 1000;
      }

      const rows: ClickupTaskOverviewRow[] = [];
      const MAX_PAGES = 10;
      for (let page = 0; page < MAX_PAGES; page += 1) {
        const r = await fetchClickupTeamTasksJson({
          assigneeId: input.assigneeId,
          spaceId: input.spaceId === "all" ? undefined : input.spaceId,
          startDateStart: rangeStart,
          startDateEnd: rangeEnd,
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
        const aT = a.startDate ? new Date(a.startDate).getTime() : 0;
        const bT = b.startDate ? new Date(b.startDate).getTime() : 0;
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

  /**
   * Debug: ยิง GET /team/{id}/task แบบเดียวกับ load task — คืน JSON ดิบ + สรุป keys / custom_fields
   * ขอบเขต user/space ต้องอยู่ใน MST_* ที่ Active (เหมือนตอน sync)
   */
  debugTeamTasksRaw: publicProcedure
    .input(
      z.object({
        assigneeId: z.string().min(1),
        spaceId: z.string().min(1),
        page: z.number().int().min(0).max(99).default(0),
      }),
    )
    .mutation(async ({ ctx, input }): Promise<ClickupDebugTeamTasksPayload> => {
      const [activeUser, activeSpaces] = await Promise.all([
        ctx.db.mstUser.findFirst({
          where: { id: input.assigneeId, status: "Active" },
          select: { id: true, name: true },
        }),
        ctx.db.mstSpace.findMany({
          where: { status: "Active" },
          select: { id: true, name: true },
          orderBy: { name: "asc" },
        }),
      ]);

      if (!activeUser) {
        return {
          kind: "client_error",
          message:
            "assigneeId ไม่อยู่ใน MST_USER หรือไม่ใช่สถานะ Active — เลือกผู้ใช้จากรายการในระบบ",
        };
      }

      const allSpaceIds = activeSpaces.map((s) => s.id);
      let spaceIdsSent: string[];
      let truncated = false;

      if (input.spaceId === "all") {
        spaceIdsSent = allSpaceIds.slice(0, CLICKUP_SPACE_IDS_CHUNK);
        truncated = allSpaceIds.length > CLICKUP_SPACE_IDS_CHUNK;
      } else {
        if (!allSpaceIds.includes(input.spaceId)) {
          return {
            kind: "client_error",
            message:
              "spaceId ไม่อยู่ใน MST_SPACE หรือไม่ใช่สถานะ Active — เลือก Space จากรายการในระบบ",
          };
        }
        spaceIdsSent = [input.spaceId];
      }

      if (spaceIdsSent.length === 0) {
        return {
          kind: "client_error",
          message:
            "ไม่มี MST_SPACE สถานะ Active — เพิ่ม Space ใน Space scope ก่อน",
        };
      }

      const apiQueryDescription =
        `GET /api/v2/team/{CLICKUP_TEAM_ID}/task?include_closed=true&subtasks=true&page=${String(input.page)}&assignees[]={assigneeId}&space_ids[]=` +
        spaceIdsSent.join("&space_ids[]=");

      const r = await fetchClickupTeamTasksJson({
        assigneeId: input.assigneeId,
        spaceIds: spaceIdsSent,
        page: input.page,
      });

      if (!r.ok) {
        if (r.skipped) return { kind: "skipped", message: r.skipped };
        return {
          kind: "error",
          status: r.status ?? 0,
          body: r.body ?? "",
        };
      }

      const summary = summarizeClickupTeamTasksBody(r.data);

      return {
        kind: "ok",
        query: {
          assigneeId: input.assigneeId,
          assigneeName: activeUser.name,
          spaceId: input.spaceId,
          page: input.page,
          spaceIdsSentToApi: spaceIdsSent,
          spaceIdsTruncated: truncated,
          apiQueryDescription,
        },
        summary,
        raw: r.data,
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
      return executeClickupSyncToDb(ctx.db, input, { intLogMode: "per-user" });
    }),
});
