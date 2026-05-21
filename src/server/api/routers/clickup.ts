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
  CLICKUP_TASK_DUE_DATE_GT_LT_PAD_MS,
  clickupPostTaskAttachment,
  clickupPostTaskCustomFieldValue,
  clickupPostTaskTime,
  createClickupTaskJson,
  executeClickupSyncToDb,
  extractActualPoint,
  extractClickupAssigneeRows,
  extractEstimatePoint,
  fetchClickupTaskJson,
  fetchClickupFolderListsJson,
  fetchClickupListFieldsJson,
  fetchClickupListTasksJson,
  fetchClickupSpacesJson,
  fetchClickupSpaceFoldersJson,
  fetchClickupSpaceListsJson,
  fetchClickupTeamJson,
  fetchClickupTeamTasksJson,
  fetchClickupListDetailsJson,
  pickClickupTaskStatus,
  pickDueDate,
  pickStartDate,
  toNum,
  updateClickupTaskJson,
  waitForClickupTaskToMatchExpected,
  type ClickupSyncToDbPayload,
} from "~/server/lib/clickupTaskDbSync";
import {
  getSyncProgress,
  setSyncProgress,
} from "~/server/lib/clickupSyncProgress";
import { z } from "zod";
import { Buffer } from "node:buffer";

export type { ClickupSyncToDbPayload };

/** ค่าเดียวกับ click-down `FOLDERLESS` — เลือก List ระดับ Space (ไม่มี Folder) */
export const CREATE_TASK_FOLDERLESS = "__folderless__";

function dateToLocalYmd(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function folderIdFromClickupTask(task: Record<string, unknown>): string {
  const f = task.folder;
  if (f === false || f == null) return CREATE_TASK_FOLDERLESS;
  if (typeof f === "object") {
    const id = (f as Record<string, unknown>).id;
    if (id != null && String(id).trim()) return String(id).trim();
  }
  return CREATE_TASK_FOLDERLESS;
}

function parentTaskIdFromClickupTask(task: Record<string, unknown>): string {
  const p = task.parent;
  if (p == null || p === false) return "";
  if (typeof p === "string" && p.trim()) return p.trim();
  if (typeof p === "object") {
    const id = (p as Record<string, unknown>).id;
    if (id != null) return String(id);
  }
  return "";
}

function customFieldValueString(field: Record<string, unknown>): string {
  const ft = typeof field.type === "string" ? field.type : "";
  const val = field.value;
  if (val == null || val === "") return "";
  if (ft === "drop_down") {
    if (typeof val === "object" && val !== null && "id" in val) {
      const id = (val as Record<string, unknown>).id;
      return id != null ? String(id) : "";
    }
    return String(val);
  }
  if (ft === "date") {
    const ms = toNum(val);
    if (!ms) return "";
    return dateToLocalYmd(new Date(ms));
  }
  if (ft === "number") {
    const n = toNum(val);
    return n ? String(n) : "";
  }
  if (typeof val === "string") return val;
  if (typeof val === "number" || typeof val === "boolean") return String(val);
  return "";
}

function mapListCustomFieldForUi(f: Record<string, unknown>): {
  id: string;
  name: string;
  type: string;
  hideFromGuests: boolean;
  options: Array<{ value: string; label: string }>;
} | null {
  const id = f.id != null ? String(f.id) : "";
  const name = typeof f.name === "string" ? f.name : "";
  const type = typeof f.type === "string" ? f.type : "";
  if (!id || !name) return null;
  const hideFromGuests = f.hide_from_guests === true;
  const tc =
    f.type_config && typeof f.type_config === "object"
      ? (f.type_config as Record<string, unknown>)
      : null;
  const rawOpts = tc && Array.isArray(tc.options) ? tc.options : [];
  const options: Array<{ value: string; label: string }> = [];
  for (const o of rawOpts) {
    if (!o || typeof o !== "object") continue;
    const opt = o as Record<string, unknown>;
    const label = typeof opt.name === "string" ? opt.name : "";
    const v = opt.orderindex ?? opt.id;
    const value = v != null ? String(v) : "";
    if (!label || value === "") continue;
    options.push({ value, label });
  }
  return { id, name, type, hideFromGuests, options };
}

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
    const status =
      pickClickupTaskStatus(task) ?? "unknown";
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
              profilePictureUrl: z.string().max(2048).optional().nullable(),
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
            profilePictureUrl: u.profilePictureUrl?.trim() || null,
          },
          update: {
            name: u.name,
            role: u.role || null,
            company: u.team || null,
            status: u.status || "Active",
            profilePictureUrl: u.profilePictureUrl?.trim() || null,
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
              profilePictureUrl: z.string().max(2048).optional().nullable(),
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
            profilePictureUrl: u.profilePictureUrl?.trim() || null,
          },
          update: {
            name: u.name,
            role: u.role || null,
            company: u.team || null,
            status: u.status || "Active",
            profilePictureUrl: u.profilePictureUrl?.trim() || null,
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

  syncSpaceStatusesToDb: publicProcedure.mutation(async ({ ctx }) => {
    const spaceR = await fetchClickupSpacesJson();
    if (!spaceR.ok) {
      if (spaceR.skipped) throw new Error(`Skipped: ${spaceR.skipped}`);
      throw new Error(`Clickup API Error ${spaceR.status}: ${spaceR.body}`);
    }

    const spaces = (spaceR.data as { spaces?: any[] }).spaces;
    if (!Array.isArray(spaces)) {
      throw new Error("Invalid response format from ClickUp spaces API");
    }

    let upsertedCount = 0;
    
    // Process each space
    for (const space of spaces) {
      const spaceId = space.id != null ? String(space.id) : null;
      if (!spaceId) continue;
      
      const statuses = space.statuses;
      if (!Array.isArray(statuses)) continue;
      
      for (const s of statuses) {
        if (!s || typeof s !== "object") continue;
        const name = typeof s.status === "string" ? s.status.trim() : "";
        if (!name) continue;
        
        const color = typeof s.color === "string" ? s.color : null;
        const rawType = typeof s.type === "string" ? s.type.trim() : "custom";
        const groupName = rawType.charAt(0).toUpperCase() + rawType.slice(1).toLowerCase();
        
        const group = await ctx.db.mstStatusGroup.upsert({
          where: { name: groupName },
          create: { name: groupName },
          update: {}
        });
        
        // Upsert into DB
        await ctx.db.mstStatus.upsert({
          where: {
            spaceId_name: {
              spaceId: spaceId,
              name: name
            }
          },
          create: {
            spaceId: spaceId,
            name: name,
            color: color,
            groupId: group.id
          },
          update: {
            color: color,
            groupId: group.id
          }
        });
        
        upsertedCount++;
      }
    }
    
    return {
      kind: "ok",
      syncedStatuses: upsertedCount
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
          dueDateStart:
            rangeStart !== undefined
              ? rangeStart - CLICKUP_TASK_DUE_DATE_GT_LT_PAD_MS
              : undefined,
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
      let tasks = [...uniqueMap.values()];
      if (rangeStart !== undefined && rangeEnd !== undefined) {
        tasks = tasks.filter((row) => {
          if (!row.dueDate) return false;
          const t = new Date(row.dueDate).getTime();
          if (Number.isNaN(t)) return false;
          return t >= rangeStart && t < rangeEnd;
        });
      }
      tasks.sort((a, b) => {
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

  /**
   * Create Task UI helpers (Space/Folder/List + create)
   * จำกัด scope ตาม MST_* (Active) เพื่อให้สอดคล้องกับการ sync
   */
  createTaskGetSpaces: publicProcedure.query(async ({ ctx }) => {
    const spaces = await ctx.db.mstSpace.findMany({
      where: { status: "Active" },
      select: { id: true, name: true },
      orderBy: { name: "asc" },
    });
    return { kind: "ok" as const, spaces };
  }),

  createTaskGetAssignees: publicProcedure.query(async ({ ctx }) => {
    const [teamR, mstUsers] = await Promise.all([
      fetchClickupTeamJson(),
      ctx.db.mstUser.findMany({
        where: { status: "Active" },
        select: { id: true },
      }),
    ]);
    if (!teamR.ok) {
      if (teamR.skipped) return { kind: "skipped" as const, message: teamR.skipped };
      return {
        kind: "error" as const,
        status: teamR.status ?? 0,
        body: teamR.body ?? "",
      };
    }
    const allowed = new Set(mstUsers.map((u) => u.id));
    const members = mapClickupTeamPayloadToMembers(teamR.data).filter(
      (m) => m.status === "Active" && allowed.has(m.id),
    );
    return { kind: "ok" as const, members };
  }),

  createTaskGetFolders: publicProcedure
    .input(z.object({ spaceId: z.string().min(1) }))
    .query(async ({ ctx, input }) => {
      const allowed = await ctx.db.mstSpace.findFirst({
        where: { id: input.spaceId, status: "Active" },
        select: { id: true },
      });
      if (!allowed) {
        return { kind: "client_error" as const, message: "Space นี้ไม่ได้อยู่ใน scope (Active)" };
      }
      const r = await fetchClickupSpaceFoldersJson(input.spaceId);
      if (!r.ok) {
        if (r.skipped) return { kind: "skipped" as const, message: r.skipped };
        return { kind: "error" as const, status: r.status ?? 0, body: r.body ?? "" };
      }
      const foldersRaw =
        r.data && typeof r.data === "object"
          ? (r.data as { folders?: unknown }).folders
          : undefined;
      const folders = Array.isArray(foldersRaw)
        ? foldersRaw
            .map((f) => {
              if (!f || typeof f !== "object") return null;
              const o = f as Record<string, unknown>;
              const id = o.id != null ? String(o.id) : "";
              const name = typeof o.name === "string" ? o.name : "";
              if (!id || !name) return null;
              return { id, name };
            })
            .filter(Boolean)
        : [];
      return { kind: "ok" as const, folders };
    }),

  createTaskGetLists: publicProcedure
    .input(
      z.object({
        spaceId: z.string().min(1),
        folderId: z.string().min(1),
      }),
    )
    .query(async ({ ctx, input }) => {
      const allowed = await ctx.db.mstSpace.findFirst({
        where: { id: input.spaceId, status: "Active" },
        select: { id: true },
      });
      if (!allowed) {
        return { kind: "client_error" as const, message: "Space นี้ไม่ได้อยู่ใน scope (Active)" };
      }

      const r =
        input.folderId === CREATE_TASK_FOLDERLESS
          ? await fetchClickupSpaceListsJson(input.spaceId)
          : await fetchClickupFolderListsJson(input.folderId);
      if (!r.ok) {
        if (r.skipped) return { kind: "skipped" as const, message: r.skipped };
        return { kind: "error" as const, status: r.status ?? 0, body: r.body ?? "" };
      }
      const listsRaw =
        r.data && typeof r.data === "object"
          ? (r.data as { lists?: unknown }).lists
          : undefined;
      const lists = Array.isArray(listsRaw)
        ? listsRaw
            .map((f) => {
              if (!f || typeof f !== "object") return null;
              const o = f as Record<string, unknown>;
              const id = o.id != null ? String(o.id) : "";
              const name = typeof o.name === "string" ? o.name : "";
              if (!id || !name) return null;
              return { id, name };
            })
            .filter(Boolean)
        : [];
      return { kind: "ok" as const, lists };
    }),

  createTaskGetListDetails: publicProcedure
    .input(z.object({ listId: z.string().min(1) }))
    .query(async ({ input }) => {
      const [listR, fieldsR] = await Promise.all([
        fetchClickupListDetailsJson(input.listId),
        fetchClickupListFieldsJson(input.listId),
      ]);
      if (!listR.ok) {
        if (listR.skipped) return { kind: "skipped" as const, message: listR.skipped };
        return { kind: "error" as const, status: listR.status ?? 0, body: listR.body ?? "" };
      }
      if (!fieldsR.ok) {
        if (fieldsR.skipped) return { kind: "skipped" as const, message: fieldsR.skipped };
        return { kind: "error" as const, status: fieldsR.status ?? 0, body: fieldsR.body ?? "" };
      }

      const listData = listR.data && typeof listR.data === "object" ? (listR.data as Record<string, unknown>) : {};
      const statusesRaw = listData.statuses;
      const statuses = Array.isArray(statusesRaw)
        ? statusesRaw
            .map((s) => {
              if (!s || typeof s !== "object") return null;
              const o = s as Record<string, unknown>;
              const status = typeof o.status === "string" ? o.status : "";
              const color = typeof o.color === "string" ? o.color : null;
              if (!status) return null;
              return { status, color };
            })
            .filter((x): x is { status: string; color: string | null } => x != null)
        : [];

      const fieldsRoot =
        fieldsR.data && typeof fieldsR.data === "object"
          ? (fieldsR.data as { fields?: unknown }).fields
          : undefined;
      const fromFields = Array.isArray(fieldsRoot) ? fieldsRoot : [];
      const listCf = listData.custom_fields;
      const fromList = Array.isArray(listCf) ? listCf : [];
      const merged = fromFields.length > 0 ? fromFields : fromList;

      const customFields = merged
        .map((x) =>
          x && typeof x === "object" ? mapListCustomFieldForUi(x as Record<string, unknown>) : null,
        )
        .filter((x): x is NonNullable<typeof x> => x != null);

      return { kind: "ok" as const, statuses, customFields };
    }),

  createTaskGetParentTasks: publicProcedure
    .input(z.object({ listId: z.string().min(1) }))
    .query(async ({ input }) => {
      const r = await fetchClickupListTasksJson(input.listId);
      if (!r.ok) {
        if (r.skipped) return { kind: "skipped" as const, message: r.skipped };
        return { kind: "error" as const, status: r.status ?? 0, body: r.body ?? "" };
      }
      const tasksRaw =
        r.data && typeof r.data === "object"
          ? (r.data as { tasks?: unknown }).tasks
          : undefined;
      const tasks = Array.isArray(tasksRaw)
        ? tasksRaw
            .map((t) => {
              if (!t || typeof t !== "object") return null;
              const o = t as Record<string, unknown>;
              const id = o.id != null ? String(o.id) : "";
              const name = typeof o.name === "string" ? o.name : "";
              if (!id || !name) return null;
              return { id, name };
            })
            .filter(Boolean)
        : [];
      return { kind: "ok" as const, tasks };
    }),

  getTaskForEdit: publicProcedure
    .input(z.object({ taskId: z.string().min(1).max(64) }))
    .query(async ({ ctx, input }) => {
      const r = await fetchClickupTaskJson(input.taskId.trim());
      if (!r.ok) {
        if (r.skipped) return { kind: "skipped" as const, message: r.skipped };
        return { kind: "error" as const, status: r.status ?? 0, body: r.body ?? "" };
      }
      const task =
        r.data && typeof r.data === "object" ? (r.data as Record<string, unknown>) : null;
      if (!task) {
        return { kind: "error" as const, status: 0, body: "empty task payload" };
      }

      const spaceObj =
        task.space && typeof task.space === "object"
          ? (task.space as Record<string, unknown>)
          : null;
      const spaceId = spaceObj?.id != null ? String(spaceObj.id) : "";
      if (!spaceId) {
        return { kind: "client_error" as const, message: "Task ไม่มี space id" };
      }

      const allowed = await ctx.db.mstSpace.findFirst({
        where: { id: spaceId, status: "Active" },
        select: { id: true },
      });
      if (!allowed) {
        return {
          kind: "client_error" as const,
          message: "Space ของ Task นี้ไม่ได้อยู่ใน scope (Active)",
        };
      }

      const listObj =
        task.list && typeof task.list === "object"
          ? (task.list as Record<string, unknown>)
          : null;
      const listId = listObj?.id != null ? String(listObj.id) : "";
      if (!listId) {
        return { kind: "client_error" as const, message: "Task ไม่มี list id" };
      }

      const folderId = folderIdFromClickupTask(task);
      const parentTaskId = parentTaskIdFromClickupTask(task);

      const name = typeof task.name === "string" ? task.name : "";
      const markdownDescription =
        typeof task.markdown_description === "string"
          ? task.markdown_description
          : typeof task.description === "string"
            ? task.description
            : "";

      const status = pickClickupTaskStatus(task) ?? "";

      const assigneeIds = extractClickupAssigneeRows(task).map((a) => a.id);

      const sd = pickStartDate(task);
      const dd = pickDueDate(task);
      const startDateYmd = sd ? dateToLocalYmd(sd) : "";
      const dueDateYmd = dd ? dateToLocalYmd(dd) : "";

      const ptsNative = toNum(task.points);
      const ptsCf = extractActualPoint(task);
      const sprintPoints =
        typeof ptsCf === "number" && Number.isFinite(ptsCf) && ptsCf !== 0
          ? String(ptsCf)
          : ptsNative
            ? String(ptsNative)
            : "";

      const teMs = toNum(task.time_estimate);
      const timeEstimateHours =
        teMs > 0 ? String(Math.round((teMs / 3600000) * 1000) / 1000) : "";

      const cfValues: Record<string, string> = {};
      const fields = task.custom_fields;
      if (Array.isArray(fields)) {
        for (const item of fields) {
          if (!item || typeof item !== "object") continue;
          const f = item as Record<string, unknown>;
          const fid = f.id != null ? String(f.id) : "";
          if (!fid) continue;
          const v = customFieldValueString(f);
          if (v !== "") cfValues[fid] = v;
        }
      }

      return {
        kind: "ok" as const,
        task: {
          taskId: task.id != null ? String(task.id) : input.taskId.trim(),
          spaceId,
          folderId,
          listId,
          parentTaskId,
          name,
          markdownDescription,
          status,
          assigneeIds,
          startDateYmd,
          dueDateYmd,
          sprintPoints,
          timeEstimateHours,
          cfValues,
        },
      };
    }),

  createTask: publicProcedure
    .input(
      z.object({
        spaceId: z.string().min(1),
        listId: z.string().min(1),
        name: z.string().trim().min(1).max(500),
        description: z.string().max(100_000).optional(),
        markdownDescription: z.string().max(100_000).optional(),
        status: z.string().max(200).optional(),
        assigneeIds: z.array(z.string()).default([]),
        startDateMs: z.number().int().positive().optional(),
        dueDateMs: z.number().int().positive().optional(),
        points: z.number().finite().optional(),
        timeEstimateMs: z.number().int().nonnegative().optional(),
        parentTaskId: z.string().max(64).optional(),
        customFieldUpdates: z
          .array(
            z.object({
              fieldId: z.string().min(1),
              value: z.any(),
            }),
          )
          .default([]),
        actualTimeMs: z.number().int().nonnegative().optional(),
        attachments: z
          .array(
            z.object({
              filename: z.string().min(1).max(260),
              contentType: z.string().max(120).default("application/octet-stream"),
              base64: z.string().min(1).max(12_000_000),
            }),
          )
          .default([]),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      const allowed = await ctx.db.mstSpace.findFirst({
        where: { id: input.spaceId, status: "Active" },
        select: { id: true },
      });
      if (!allowed) {
        return { kind: "client_error" as const, message: "Space นี้ไม่ได้อยู่ใน scope (Active)" };
      }

      const r = await createClickupTaskJson({
        listId: input.listId,
        name: input.name,
        description: input.description,
        markdownDescription: input.markdownDescription,
        assigneeIds: input.assigneeIds,
        startDateMs: input.startDateMs,
        dueDateMs: input.dueDateMs,
        points: input.points,
        timeEstimateMs: input.timeEstimateMs,
        status: input.status,
        parentTaskId: input.parentTaskId,
      });
      if (!r.ok) {
        if (r.skipped) return { kind: "skipped" as const, message: r.skipped };
        return { kind: "error" as const, status: r.status ?? 0, body: r.body ?? "" };
      }

      const task = r.data && typeof r.data === "object" ? (r.data as Record<string, unknown>) : null;
      const taskId = task?.id != null ? String(task.id) : "";
      const url = typeof task?.url === "string" ? task.url : null;
      if (!taskId) {
        return { kind: "error" as const, status: 0, body: "ClickUp ไม่คืน task id" };
      }

      const warnings: string[] = [];

      for (const cf of input.customFieldUpdates) {
        const ur = await clickupPostTaskCustomFieldValue({
          taskId,
          fieldId: cf.fieldId,
          value: cf.value,
        });
        if (!ur.ok) {
          warnings.push(`Custom field ${cf.fieldId}: ${ur.body}`);
        }
      }

      if (typeof input.actualTimeMs === "number" && input.actualTimeMs > 0) {
        const tr = await clickupPostTaskTime({
          taskId,
          durationMs: input.actualTimeMs,
        });
        if (!tr.ok) {
          warnings.push(`Log time: ${tr.body}`);
        }
      }

      for (const att of input.attachments) {
        let buf: Buffer;
        try {
          buf = Buffer.from(att.base64, "base64");
        } catch {
          warnings.push(`Attachment ${att.filename}: decode failed`);
          continue;
        }
        if (buf.length > 8 * 1024 * 1024) {
          warnings.push(`Attachment ${att.filename}: file too large (max 8MB)`);
          continue;
        }
        const ar = await clickupPostTaskAttachment({
          taskId,
          filename: att.filename,
          contentType: att.contentType || "application/octet-stream",
          bytes: new Uint8Array(buf),
        });
        if (!ar.ok) {
          warnings.push(`Attachment ${att.filename}: ${ar.body}`);
        }
      }

      return { kind: "ok" as const, task: { id: taskId, url }, warnings };
    }),

  updateTask: publicProcedure
    .input(
      z.object({
        taskId: z.string().min(1).max(64),
        spaceId: z.string().min(1),
        name: z.string().trim().min(1).max(500),
        description: z.string().max(100_000).optional(),
        markdownDescription: z.string().max(100_000).optional(),
        status: z.string().max(200).optional(),
        assigneeIds: z.array(z.string()).default([]),
        startDateMs: z.number().int().positive().nullish(),
        dueDateMs: z.number().int().positive().nullish(),
        points: z.number().finite().optional(),
        timeEstimateMs: z.number().int().nonnegative().nullish(),
        customFieldUpdates: z
          .array(
            z.object({
              fieldId: z.string().min(1),
              value: z.any(),
            }),
          )
          .default([]),
        attachments: z
          .array(
            z.object({
              filename: z.string().min(1).max(260),
              contentType: z.string().max(120).default("application/octet-stream"),
              base64: z.string().min(1).max(12_000_000),
            }),
          )
          .default([]),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      const allowed = await ctx.db.mstSpace.findFirst({
        where: { id: input.spaceId, status: "Active" },
        select: { id: true },
      });
      if (!allowed) {
        return { kind: "client_error" as const, message: "Space นี้ไม่ได้อยู่ใน scope (Active)" };
      }

      const startDateMs =
        input.startDateMs === null
          ? null
          : typeof input.startDateMs === "number"
            ? input.startDateMs
            : undefined;
      const dueDateMs =
        input.dueDateMs === null
          ? null
          : typeof input.dueDateMs === "number"
            ? input.dueDateMs
            : undefined;
      const timeEstimateMs =
        input.timeEstimateMs === null
          ? null
          : typeof input.timeEstimateMs === "number"
            ? input.timeEstimateMs
            : undefined;

      const r = await updateClickupTaskJson({
        taskId: input.taskId.trim(),
        name: input.name,
        description: input.description,
        markdownDescription: input.markdownDescription,
        assigneeIds: input.assigneeIds,
        startDateMs,
        dueDateMs,
        points: input.points,
        timeEstimateMs,
        status: input.status,
      });
      if (!r.ok) {
        if (r.skipped) return { kind: "skipped" as const, message: r.skipped };
        return { kind: "error" as const, status: r.status ?? 0, body: r.body ?? "" };
      }

      const task = r.data && typeof r.data === "object" ? (r.data as Record<string, unknown>) : null;
      const taskId = task?.id != null ? String(task.id) : input.taskId.trim();
      const url = typeof task?.url === "string" ? task.url : null;

      const warnings: string[] = [];

      for (const cf of input.customFieldUpdates) {
        const ur = await clickupPostTaskCustomFieldValue({
          taskId,
          fieldId: cf.fieldId,
          value: cf.value,
        });
        if (!ur.ok) {
          warnings.push(`Custom field ${cf.fieldId}: ${ur.body}`);
        }
      }

      for (const att of input.attachments) {
        let buf: Buffer;
        try {
          buf = Buffer.from(att.base64, "base64");
        } catch {
          warnings.push(`Attachment ${att.filename}: decode failed`);
          continue;
        }
        if (buf.length > 8 * 1024 * 1024) {
          warnings.push(`Attachment ${att.filename}: file too large (max 8MB)`);
          continue;
        }
        const ar = await clickupPostTaskAttachment({
          taskId,
          filename: att.filename,
          contentType: att.contentType || "application/octet-stream",
          bytes: new Uint8Array(buf),
        });
        if (!ar.ok) {
          warnings.push(`Attachment ${att.filename}: ${ar.body}`);
        }
      }

      return { kind: "ok" as const, task: { id: taskId, url }, warnings };
    }),

  /**
   * Poll GET task จน field หลักตรงกับ expected (หลัง updateTask)
   * — กันค่าใน ClickUp ยังไม่สะท้อนก่อน sync DB
   */
  waitTaskReflectsUpdate: publicProcedure
    .input(
      z.object({
        taskId: z.string().min(1).max(64),
        spaceId: z.string().min(1),
        expected: z.object({
          name: z.string().trim().min(1).max(500),
          status: z.string().max(200),
          assigneeIds: z.array(z.string()).default([]),
          startDateMs: z.union([z.number().int().positive(), z.null()]).optional(),
          dueDateMs: z.union([z.number().int().positive(), z.null()]).optional(),
          points: z.number().finite().optional(),
          timeEstimateMs: z.union([z.number().int().nonnegative(), z.null()]).optional(),
        }),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      const allowed = await ctx.db.mstSpace.findFirst({
        where: { id: input.spaceId, status: "Active" },
        select: { id: true },
      });
      if (!allowed) {
        return {
          kind: "client_error" as const,
          message: "Space นี้ไม่ได้อยู่ใน scope (Active)",
          matched: false,
          attempts: 0,
        };
      }

      const first = await fetchClickupTaskJson(input.taskId.trim());
      if (!first.ok) {
        if (first.skipped) {
          return {
            kind: "skipped" as const,
            message: first.skipped,
            matched: false,
            attempts: 0,
          };
        }
        return {
          kind: "error" as const,
          status: first.status ?? 0,
          body: first.body ?? "",
          matched: false,
          attempts: 0,
        };
      }
      const task =
        first.data && typeof first.data === "object"
          ? (first.data as Record<string, unknown>)
          : null;
      if (!task) {
        return {
          kind: "error" as const,
          status: 0,
          body: "empty task payload",
          matched: false,
          attempts: 0,
        };
      }

      const spaceObj =
        task.space && typeof task.space === "object"
          ? (task.space as Record<string, unknown>)
          : null;
      const sid = spaceObj?.id != null ? String(spaceObj.id) : "";
      if (sid !== input.spaceId) {
        return {
          kind: "client_error" as const,
          message: "taskId ไม่ตรงกับ space ที่ระบุ",
          matched: false,
          attempts: 0,
        };
      }

      const w = await waitForClickupTaskToMatchExpected({
        taskId: input.taskId.trim(),
        expected: input.expected,
      });

      if (w.ok) {
        return { kind: "ok" as const, matched: true, attempts: w.attempts };
      }
      return {
        kind: "ok" as const,
        matched: false,
        attempts: w.attempts,
        detail: w.detail,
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
        maxPagesPerUser: z.number().int().min(1).max(100).default(30),
        syncRunId: z.string().uuid().optional(),
      }),
    )
    .mutation(async ({ ctx, input }): Promise<ClickupSyncToDbPayload> => {
      try {
        return await executeClickupSyncToDb(ctx.db, input, {
          intLogMode: "per-user",
          progressRunId: input.syncRunId,
        });
      } catch (err) {
        if (input.syncRunId) {
          setSyncProgress(input.syncRunId, {
            status: "error",
            phase: "error",
            message:
              err instanceof Error ? err.message : "โหลด Task ล้มเหลว",
          });
        }
        throw err;
      }
    }),

  getSyncProgress: publicProcedure
    .input(z.object({ syncRunId: z.string().uuid() }))
    .query(({ input }) => getSyncProgress(input.syncRunId)),
});
