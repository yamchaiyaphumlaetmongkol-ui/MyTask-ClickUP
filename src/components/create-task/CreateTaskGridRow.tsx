"use client";

import { useEffect, useMemo } from "react";

import { AvatarThumb, SearchableDropdown } from "~/components/ui";
import type { RouterOutputs } from "~/utils/api";
import { api } from "~/utils/api";

type ListsBundleByListId = RouterOutputs["clickup"]["createTaskGetListsBundle"] extends {
  kind: "ok";
  byListId: infer B;
}
  ? B
  : Record<string, never>;

import {
  applyEstimateMdsFromEstimatePoints,
  fieldsSyncedFromSprintPoints,
  FOLDERLESS,
  type CfRow,
  type TaskDraftRow,
} from "./taskDraft";

export type SpaceItem = { id: string; label: string; meta: string };

export type CreateTaskGridRowProps = {
  row: TaskDraftRow;
  rowIndex: number;
  locationReadOnly: boolean;
  spacesLoading: boolean;
  spaceItems: SpaceItem[];
  spaceLabel: (spaceId: string) => string;
  members: Array<{
    id: string;
    name: string;
    profilePictureUrl?: string | null;
  }>;
  assigneesQ: { isLoading: boolean };
  patchRow: (rowKey: string, patch: Partial<TaskDraftRow>) => void;
  toggleAssigneeRow: (rowKey: string, memberId: string) => void;
  assigneeAddItemsFor: (assigneeIds: string[]) => Array<{
    id: string;
    label: string;
    meta: string;
    imageUrl: string | null;
  }>;
  fileInputRefs: React.MutableRefObject<
    Partial<Record<string, HTMLInputElement | null>>
  >;
  removeTaskRow: (rowKey: string) => void;
  rowsLength: number;
  isEditMode: boolean;
  /** รวม list details + parent tasks ต่อ listId (จาก parent) */
  listsBundle?: ListsBundleByListId;
  listsBundleLoading?: boolean;
  saveInProgress: boolean;
  onSave: () => void;
};

function ReadonlyCell({
  label,
  value,
  wide,
}: {
  label: string;
  value: string;
  wide?: boolean;
}) {
  return (
    <td
      className={
        wide
          ? "min-w-[18rem] max-w-2xl whitespace-normal px-2 py-3 align-top"
          : "min-w-[13rem] max-w-[22rem] whitespace-normal px-2 py-3 align-top"
      }
    >
      <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">
        {label}
      </p>
      <p className="break-words text-sm leading-snug text-slate-800" title={value}>
        {value || "—"}
      </p>
    </td>
  );
}

export function CreateTaskGridRow({
  row,
  rowIndex,
  locationReadOnly,
  spacesLoading,
  spaceItems,
  spaceLabel,
  members,
  assigneesQ,
  patchRow,
  toggleAssigneeRow,
  assigneeAddItemsFor,
  fileInputRefs,
  removeTaskRow,
  rowsLength,
  isEditMode,
  listsBundle,
  listsBundleLoading = false,
  saveInProgress,
  onSave,
}: CreateTaskGridRowProps) {
  const bundleEntry =
    row.listId && listsBundle ? listsBundle[row.listId] : undefined;
  const usePerRowListQueries = Boolean(row.listId) && !bundleEntry;

  const foldersQ = api.clickup.createTaskGetFolders.useQuery(
    { spaceId: row.spaceId },
    {
      enabled: !locationReadOnly && Boolean(row.spaceId),
      staleTime: 60_000,
      refetchOnWindowFocus: false,
    },
  );
  const listsQ = api.clickup.createTaskGetLists.useQuery(
    { spaceId: row.spaceId, folderId: row.folderId },
    {
      enabled: !locationReadOnly && Boolean(row.spaceId) && Boolean(row.folderId),
      staleTime: 60_000,
      refetchOnWindowFocus: false,
    },
  );
  const listDetailsQ = api.clickup.createTaskGetListDetails.useQuery(
    { listId: row.listId },
    {
      enabled: usePerRowListQueries,
      staleTime: 60_000,
      refetchOnWindowFocus: false,
    },
  );
  const parentTasksQ = api.clickup.createTaskGetParentTasks.useQuery(
    { listId: row.listId },
    {
      enabled: !locationReadOnly && usePerRowListQueries,
      staleTime: 60_000,
      refetchOnWindowFocus: false,
    },
  );

  const listDetailsData = bundleEntry?.details ?? listDetailsQ.data;
  const listDetailsLoading =
    Boolean(row.listId) &&
    (listsBundleLoading && !bundleEntry ? true : usePerRowListQueries && listDetailsQ.isLoading);

  const parentTasksData = bundleEntry?.parents ?? parentTasksQ.data;
  const parentTasksLoading =
    !locationReadOnly &&
    Boolean(row.listId) &&
    (listsBundleLoading && !bundleEntry
      ? true
      : usePerRowListQueries && parentTasksQ.isLoading);

  const folderItems = useMemo(() => {
    if (!foldersQ.data || foldersQ.data.kind !== "ok") return [];
    const rows = foldersQ.data.folders
      .filter((f): f is { id: string; name: string } => Boolean(f?.id && f?.name))
      .map((f) => ({
        id: f.id,
        label: f.name,
        meta: f.id,
      }));
    return [
      ...rows,
      {
        id: FOLDERLESS,
        label: "— ไม่มี Folder (Folderless) —",
        meta: "",
      },
    ];
  }, [foldersQ.data]);

  const listItems = useMemo(() => {
    if (!listsQ.data || listsQ.data.kind !== "ok") return [];
    return listsQ.data.lists
      .filter((l): l is { id: string; name: string } => Boolean(l?.id && l?.name))
      .map((l) => ({ id: l.id, label: l.name, meta: l.id }));
  }, [listsQ.data]);

  const parentTaskItems = useMemo(() => {
    const head = { id: "", label: "— สร้างเป็น Task หลัก —", meta: "" };
    if (!parentTasksData || parentTasksData.kind !== "ok") return [head];
    const tasks = parentTasksData.tasks.filter(
      (t): t is { id: string; name: string } => Boolean(t?.id && t?.name),
    );
    return [
      head,
      ...tasks.map((t) => ({ id: t.id, label: t.name, meta: t.id })),
    ];
  }, [parentTasksData]);

  const statusItems = useMemo(() => {
    const d = listDetailsData;
    if (!d || d.kind !== "ok") return [];
    return d.statuses
      .filter((s): s is { status: string; color: string | null } => Boolean(s?.status))
      .map((s) => ({
        id: s.status,
        label: s.status,
        meta: s.color ?? undefined,
      }));
  }, [listDetailsData]);

  const customFields: CfRow[] = useMemo(() => {
    const d = listDetailsData;
    if (!d || d.kind !== "ok") return [];
    return d.customFields.filter((f) => !f.hideFromGuests);
  }, [listDetailsData]);

  const folderLabel = useMemo(() => {
    if (!row.folderId) return "";
    const f = folderItems.find((x) => x.id === row.folderId);
    return f?.label ?? row.folderId;
  }, [folderItems, row.folderId]);

  const listLabel = useMemo(() => {
    if (!row.listId) return "";
    const l = listItems.find((x) => x.id === row.listId);
    return l?.label ?? row.listId;
  }, [listItems, row.listId]);

  const parentLabel = useMemo(() => {
    if (!row.parentTaskId) return "— หลัก —";
    const p = parentTaskItems.find((x) => x.id === row.parentTaskId);
    return p?.label ?? row.parentTaskId;
  }, [parentTaskItems, row.parentTaskId]);

  useEffect(() => {
    if (locationReadOnly) return;
    const d = listDetailsData;
    if (!d || d.kind !== "ok" || d.statuses.length === 0) return;
    if (row.status) return;
    patchRow(row.rowKey, { status: d.statuses[0]!.status });
  }, [listDetailsData, locationReadOnly, patchRow, row.rowKey, row.status]);

  const customFieldsStrip = (
    <div className="min-w-[28rem] max-w-none">
      {!row.listId ? (
        <p className="text-[10px] text-slate-400">เลือก List เพื่อดู Custom fields</p>
      ) : listDetailsLoading ? (
        <p className="text-[10px] text-slate-400">โหลด Custom fields…</p>
      ) : customFields.length === 0 ? (
        <p className="text-[10px] text-slate-400">ไม่มี Custom field</p>
      ) : (
        <div className="overflow-x-auto pb-1">
          <div className="flex w-max flex-nowrap items-end gap-x-6">
              {customFields.map((f) => (
                <div
                  key={f.id}
                  className="shrink-0 min-w-[17rem] max-w-[26rem]"
                >
                  {f.type === "drop_down" ? (
                    <SearchableDropdown
                      label={f.name}
                      items={[
                        { id: "", label: "— ไม่เลือก —", meta: "" },
                        ...f.options.map((o) => ({
                          id: o.value,
                          label: o.label,
                          meta: o.value,
                        })),
                      ]}
                      valueId={row.cfValues[f.id] ?? ""}
                      onChange={(id) =>
                        patchRow(row.rowKey, {
                          cfValues: { ...row.cfValues, [f.id]: id },
                        })
                      }
                      placeholder="— ไม่เลือก —"
                      emptyText="ไม่มีตัวเลือก"
                      minWidthClassName="min-w-[15rem]"
                    />
                  ) : f.type === "number" ? (
                    <div className="flex flex-col gap-1">
                      <label className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                        {f.name}
                      </label>
                      <input
                        type="number"
                        value={row.cfValues[f.id] ?? ""}
                        onChange={(e) =>
                          patchRow(row.rowKey, {
                            cfValues: {
                              ...row.cfValues,
                              [f.id]: e.target.value,
                            },
                          })
                        }
                        className="w-full rounded-lg border border-slate-200 bg-white px-2 py-2 text-sm text-slate-900"
                      />
                    </div>
                  ) : f.type === "date" ? (
                    <div className="flex flex-col gap-1">
                      <label className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                        {f.name}
                      </label>
                      <input
                        type="date"
                        value={row.cfValues[f.id] ?? ""}
                        onChange={(e) =>
                          patchRow(row.rowKey, {
                            cfValues: {
                              ...row.cfValues,
                              [f.id]: e.target.value,
                            },
                          })
                        }
                        className="w-full rounded-lg border border-slate-200 bg-white px-2 py-2 text-sm text-slate-900"
                      />
                    </div>
                  ) : (
                    <div className="flex flex-col gap-1">
                      <label className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                        {f.name}
                      </label>
                      <input
                        type="text"
                        value={row.cfValues[f.id] ?? ""}
                        onChange={(e) =>
                          patchRow(row.rowKey, {
                            cfValues: {
                              ...row.cfValues,
                              [f.id]: e.target.value,
                            },
                          })
                        }
                        placeholder={f.name}
                        className="w-full rounded-lg border border-slate-200 bg-white px-2 py-2 text-sm text-slate-900"
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
      )}
    </div>
  );

  return (
    <tr className="border-b border-slate-100 align-top">
        <td className="px-2 py-3 text-xs text-slate-500">{rowIndex + 1}</td>

        {locationReadOnly ? (
          <ReadonlyCell label="Space" value={spaceLabel(row.spaceId)} />
        ) : (
          <td className="min-w-[20rem] px-2 py-3">
            <SearchableDropdown
              label="Space"
              items={spaceItems}
              valueId={row.spaceId}
              onChange={(id) => patchRow(row.rowKey, { spaceId: id })}
              placeholder="เลือก…"
              emptyText="ไม่พบ Space"
              minWidthClassName="min-w-[11rem]"
              disabled={spacesLoading}
            />
          </td>
        )}

        {locationReadOnly ? (
          <ReadonlyCell label="Folder" value={folderLabel} />
        ) : (
          <td className="min-w-[20rem] px-2 py-3">
            <SearchableDropdown
              label="Folder"
              items={folderItems}
              valueId={row.folderId}
              onChange={(id) => patchRow(row.rowKey, { folderId: id })}
              placeholder={row.spaceId ? "เลือก…" : "Space ก่อน"}
              emptyText="ไม่พบ Folder"
              minWidthClassName="min-w-[11rem]"
              disabled={!row.spaceId || foldersQ.isLoading}
            />
          </td>
        )}

        {locationReadOnly ? (
          <ReadonlyCell label="List" value={listLabel} />
        ) : (
          <td className="min-w-[20rem] px-2 py-3">
            <SearchableDropdown
              label="List"
              items={listItems}
              valueId={row.listId}
              onChange={(id) => patchRow(row.rowKey, { listId: id })}
              placeholder={
                row.spaceId && row.folderId ? "เลือก…" : "Space+Folder ก่อน"
              }
              emptyText="ไม่พบ List"
              minWidthClassName="min-w-[11rem]"
              disabled={!row.spaceId || !row.folderId || listsQ.isLoading}
            />
          </td>
        )}

        {locationReadOnly ? (
          <ReadonlyCell label="Parent" value={parentLabel} wide />
        ) : (
          <td className="min-w-[16rem] px-2 py-3">
            <SearchableDropdown
              label="Parent"
              items={parentTaskItems}
              valueId={row.parentTaskId}
              onChange={(id) => patchRow(row.rowKey, { parentTaskId: id })}
              placeholder="— หลัก —"
              emptyText="ไม่มีใน List"
              minWidthClassName="min-w-[14rem]"
              disabled={!row.listId || parentTasksLoading}
            />
          </td>
        )}

        <td className="min-w-[10rem] px-2 py-3">
          {!row.listId ? (
            <p className="text-[10px] text-slate-400">เลือก List ก่อน</p>
          ) : listDetailsLoading ? (
            <p className="text-[10px] text-slate-400">โหลด Status…</p>
          ) : listDetailsData?.kind === "ok" && statusItems.length === 0 ? (
            <p className="text-[10px] text-slate-400">ไม่มี Status</p>
          ) : (
            <SearchableDropdown
              label="Status"
              items={statusItems}
              valueId={row.status}
              onChange={(id) => patchRow(row.rowKey, { status: id })}
              placeholder="Status…"
              emptyText="ไม่พบ"
              minWidthClassName="min-w-[9rem]"
              disabled={!row.listId || listDetailsLoading}
            />
          )}
        </td>

        <td className="px-2 py-3">
          <input
            value={row.name}
            onChange={(e) => patchRow(row.rowKey, { name: e.target.value })}
            onKeyDown={(e) => {
              if (e.key !== "Enter" || e.shiftKey || saveInProgress) return;
              if (!(e.ctrlKey || e.metaKey)) return;
              e.preventDefault();
              void onSave();
            }}
            className="w-full min-w-[11rem] rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-sm text-slate-900"
            placeholder="ชื่อ *"
          />
        </td>
        <td className="px-2 py-3">
          <textarea
            value={row.markdownDescription}
            onChange={(e) =>
              patchRow(row.rowKey, { markdownDescription: e.target.value })
            }
            rows={3}
            className="w-full min-w-[12rem] resize-y rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-sm text-slate-900"
            placeholder="Markdown…"
          />
        </td>
        <td className="min-w-[12rem] px-2 py-3">
          <div className="flex flex-col gap-2">
            {row.assigneeIds.length > 0 ? (
              <div className="flex flex-wrap gap-1">
                {row.assigneeIds.map((id) => {
                  const m = members.find((x) => x.id === id);
                  if (!m) return null;
                  return (
                    <span
                      key={id}
                      className="inline-flex max-w-full items-center gap-1 rounded-full border border-sky-200 bg-sky-50 px-1.5 py-0.5 text-[11px] font-medium text-sky-800"
                    >
                      <AvatarThumb
                        label={m.name}
                        imageUrl={m.profilePictureUrl}
                        sizeClassName="h-4 w-4"
                        textClassName="text-[8px] font-bold"
                      />
                      <span className="max-w-[14rem] whitespace-normal break-words text-left">
                        {m.name}
                      </span>
                      <button
                        type="button"
                        className="text-sky-500 hover:text-sky-800"
                        onClick={() => toggleAssigneeRow(row.rowKey, id)}
                      >
                        ×
                      </button>
                    </span>
                  );
                })}
              </div>
            ) : null}
            {!row.spaceId ? (
              <p className="text-[10px] text-slate-400">เลือก Space</p>
            ) : assigneesQ.isLoading ? (
              <p className="text-[10px] text-slate-400">โหลดสมาชิก…</p>
            ) : (
              <SearchableDropdown
                key={`${row.rowKey}:${row.assigneeIds.join(",")}`}
                label="เพิ่ม"
                items={assigneeAddItemsFor(row.assigneeIds)}
                valueId=""
                onChange={(id) => {
                  if (!id) return;
                  toggleAssigneeRow(row.rowKey, id);
                }}
                placeholder="มอบหมาย…"
                emptyText={
                  assigneeAddItemsFor(row.assigneeIds).length === 0
                    ? "ไม่มีให้เลือก"
                    : "ไม่พบ"
                }
                minWidthClassName="min-w-0"
                disabled={
                  !row.spaceId ||
                  assigneesQ.isLoading ||
                  assigneeAddItemsFor(row.assigneeIds).length === 0
                }
              />
            )}
          </div>
        </td>
        <td className="px-2 py-3">
          <input
            type="date"
            value={row.startDateYmd}
            onChange={(e) =>
              patchRow(row.rowKey, { startDateYmd: e.target.value })
            }
            className="w-full rounded-lg border border-slate-200 bg-white px-1 py-1 text-xs text-slate-900"
          />
        </td>
        <td className="px-2 py-3">
          <input
            type="date"
            value={row.dueDateYmd}
            onChange={(e) =>
              patchRow(row.rowKey, { dueDateYmd: e.target.value })
            }
            className="w-full rounded-lg border border-slate-200 bg-white px-1 py-1 text-xs text-slate-900"
          />
        </td>
        <td className="px-2 py-3">
          <input
            type="number"
            min={0}
            value={row.sprintPoints}
            onChange={(e) =>
              patchRow(
                row.rowKey,
                fieldsSyncedFromSprintPoints(
                  e.target.value,
                  row.cfValues,
                  customFields,
                ),
              )
            }
            placeholder="0"
            className="w-full rounded-lg border border-slate-200 bg-white px-1 py-1 text-xs text-slate-900"
          />
        </td>
        <td className="px-2 py-3">
          <input
            type="number"
            min={0}
            step={0.125}
            value={row.estimatePoints}
            onChange={(e) => {
              const estimatePoints = e.target.value;
              patchRow(row.rowKey, {
                estimatePoints,
                cfValues: applyEstimateMdsFromEstimatePoints(
                  row.cfValues,
                  customFields,
                  estimatePoints,
                ),
              });
            }}
            placeholder="pt"
            title="กรอก point — บันทึกเป็น time estimate (×8 ชม.) ที่ ClickUp"
            className="w-full rounded-lg border border-slate-200 bg-white px-1 py-1 text-xs text-slate-900"
          />
        </td>
        <td className="px-2 py-3">
          <input
            type="number"
            min={0}
            step={0.5}
            value={row.actualTimeHours}
            onChange={(e) =>
              patchRow(row.rowKey, { actualTimeHours: e.target.value })
            }
            placeholder="ชม."
            title="ชั่วโมง actual — เติมจาก Pts × 8 แต่แก้เองได้"
            className="w-full rounded-lg border border-slate-200 bg-white px-1 py-1 text-xs text-slate-900"
          />
        </td>
        <td className="px-2 py-3">
          <button
            type="button"
            onClick={() => fileInputRefs.current[row.rowKey]?.click()}
            className="mb-1 w-full rounded border border-dashed border-slate-200 px-1 py-1.5 text-[10px] text-slate-500 transition hover:border-sky-300 hover:bg-sky-50/40"
          >
            + รูป
          </button>
          <input
            ref={(el) => {
              if (el) fileInputRefs.current[row.rowKey] = el;
              else delete fileInputRefs.current[row.rowKey];
            }}
            type="file"
            multiple
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const files = Array.from(e.target.files ?? []);
              e.target.value = "";
              patchRow(row.rowKey, {
                attachments: [...row.attachments, ...files],
              });
            }}
          />
          {row.attachments.length > 0 ? (
            <div className="flex max-w-[120px] flex-col gap-1">
              {row.attachments.map((f, i) => (
                <span
                  key={`${f.name}-${i}`}
                  className="inline-flex items-center justify-between gap-1 truncate rounded border border-slate-200 bg-slate-50 px-1 py-0.5 text-[10px] text-slate-700"
                >
                  <span className="truncate">{f.name}</span>
                  <button
                    type="button"
                    className="shrink-0 text-slate-400 hover:text-rose-600"
                    onClick={() =>
                      patchRow(row.rowKey, {
                        attachments: row.attachments.filter((_, j) => j !== i),
                      })
                    }
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          ) : null}
        </td>
        <td className="min-w-[28rem] border-l border-slate-100 bg-slate-50/50 px-2 py-3 align-top">
          {customFieldsStrip}
        </td>
        <td className="px-2 py-3 text-center">
          {rowsLength > 1 ? (
            <button
              type="button"
              onClick={() => removeTaskRow(row.rowKey)}
              className="rounded-lg border border-red-200 bg-red-50 px-5 py-1 text-xs font-medium text-red-700 transition hover:bg-red-100"
              title="ลบแถว"
            >
              ลบ
            </button>
          ) : (
            <span className="text-[10px] text-slate-300">—</span>
          )}
        </td>
      </tr>
  );
}
