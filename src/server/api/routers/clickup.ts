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

function pickTaskDateIso(task: Record<string, unknown>): string | null {
  const due = toNum(task.due_date);
  const created = toNum(task.date_created);
  const ts = due || created;
  if (!ts) return null;
  const d = new Date(ts);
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
      return executeClickupSyncToDb(ctx.db, input, { intLogMode: "per-user" });
    }),
});
