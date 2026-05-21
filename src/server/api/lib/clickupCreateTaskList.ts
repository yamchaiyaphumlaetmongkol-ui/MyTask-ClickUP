import {
  fetchClickupListDetailsJson,
  fetchClickupListFieldsJson,
  fetchClickupListTasksJson,
} from "~/server/lib/clickupTaskDbSync";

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

export type CreateTaskListDetailsPayload =
  | {
      kind: "ok";
      statuses: Array<{ status: string; color: string | null }>;
      customFields: Array<{
        id: string;
        name: string;
        type: string;
        hideFromGuests: boolean;
        options: Array<{ value: string; label: string }>;
      }>;
    }
  | { kind: "skipped"; message: string }
  | { kind: "error"; status: number; body: string };

export type CreateTaskParentTasksPayload =
  | { kind: "ok"; tasks: Array<{ id: string; name: string }> }
  | { kind: "skipped"; message: string }
  | { kind: "error"; status: number; body: string };

export async function buildCreateTaskListDetails(
  listId: string,
): Promise<CreateTaskListDetailsPayload> {
  const [listR, fieldsR] = await Promise.all([
    fetchClickupListDetailsJson(listId),
    fetchClickupListFieldsJson(listId),
  ]);
  if (!listR.ok) {
    if (listR.skipped) return { kind: "skipped", message: listR.skipped };
    return { kind: "error", status: listR.status ?? 0, body: listR.body ?? "" };
  }
  if (!fieldsR.ok) {
    if (fieldsR.skipped) return { kind: "skipped", message: fieldsR.skipped };
    return { kind: "error", status: fieldsR.status ?? 0, body: fieldsR.body ?? "" };
  }

  const listData =
    listR.data && typeof listR.data === "object"
      ? (listR.data as Record<string, unknown>)
      : {};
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
      x && typeof x === "object"
        ? mapListCustomFieldForUi(x as Record<string, unknown>)
        : null,
    )
    .filter((x): x is NonNullable<typeof x> => x != null);

  return { kind: "ok", statuses, customFields };
}

export async function buildCreateTaskParentTasks(
  listId: string,
): Promise<CreateTaskParentTasksPayload> {
  const r = await fetchClickupListTasksJson(listId);
  if (!r.ok) {
    if (r.skipped) return { kind: "skipped", message: r.skipped };
    return { kind: "error", status: r.status ?? 0, body: r.body ?? "" };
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
        .filter((x): x is { id: string; name: string } => x != null)
    : [];
  return { kind: "ok", tasks };
}
