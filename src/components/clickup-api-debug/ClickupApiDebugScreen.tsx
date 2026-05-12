"use client";

import { useMemo, useState } from "react";

import {
  AppCard,
  Button,
  Input,
  LoadingOverlay,
  PageHeader,
  SearchableDropdown,
  useAlert,
} from "~/components/ui";
import type { RouterOutputs } from "~/utils/api";
import { api } from "~/utils/api";

type DebugPayload = RouterOutputs["clickup"]["debugTeamTasksRaw"];

export function ClickupApiDebugScreen() {
  const { showAlert } = useAlert();
  const filtersQ = api.taskDashboard.getFilters.useQuery(undefined, {
    staleTime: 30_000,
    refetchOnWindowFocus: false,
  });

  const [assigneeId, setAssigneeId] = useState("");
  const [spaceId, setSpaceId] = useState("all");
  const [page, setPage] = useState("0");
  const [lastResult, setLastResult] = useState<DebugPayload | null>(null);

  const members = filtersQ.data?.members ?? [];
  const spaces = filtersQ.data?.spaces ?? [];

  const debugMut = api.clickup.debugTeamTasksRaw.useMutation({
    onSuccess: (data) => {
      setLastResult(data);
      if (data.kind === "ok") {
        showAlert(
          `ได้ response แล้ว — ${data.summary.taskCount} งานในหน้านี้`,
          "success",
        );
      } else if (data.kind === "client_error") {
        showAlert(data.message, "warning");
      } else if (data.kind === "skipped") {
        showAlert(data.message, "warning");
      } else {
        showAlert(`API error [${data.status}]: ${data.body}`, "error");
      }
    },
    onError: (err) => {
      showAlert(err.message, "error");
    },
  });

  const pageNum = useMemo(() => {
    const n = Number.parseInt(page, 10);
    return Number.isFinite(n) && n >= 0 ? n : 0;
  }, [page]);

  const jsonText = useMemo(() => {
    if (!lastResult || lastResult.kind !== "ok") return "";
    try {
      return JSON.stringify(lastResult.raw, null, 2);
    } catch {
      return String(lastResult.raw);
    }
  }, [lastResult]);

  const canRun = Boolean(assigneeId) && !debugMut.isPending;

  return (
    <div className="mx-auto w-full max-w-[1200px] space-y-6 px-4 py-8">
      <LoadingOverlay
        isLoading={filtersQ.isFetching || debugMut.isPending}
        showProgress={true}
      />

      <PageHeader
        title="ClickUp API — ตรวจ JSON load task"
        description="ยิง GET /team/{teamId}/task ด้วย assignee และ space_ids เหมือนตอนโหลดงาน โดยใช้รายการจาก MST_USER / MST_SPACE (Active) เท่านั้น"
      />

      <AppCard className="p-4">
        <h2 className="mb-4 text-base font-semibold text-slate-900">พารามิเตอร์</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <SearchableDropdown
            label="Person (MST_USER)"
            items={members.map((m) => ({
              id: m.id,
              label: m.name,
              meta: m.role ?? "",
            }))}
            valueId={assigneeId}
            onChange={setAssigneeId}
            minWidthClassName="w-full"
          />
          <SearchableDropdown
            label="Space (MST_SPACE)"
            items={[
              { id: "all", label: "All (สูงสุด 25 space ต่อคำขอ)" },
              ...spaces.map((s) => ({ id: s.id, label: s.name })),
            ]}
            valueId={spaceId}
            onChange={setSpaceId}
            minWidthClassName="w-full"
          />
          <div className="w-full">
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Page (0 = หน้าแรก)
            </label>
            <Input
              type="number"
              min={0}
              value={page}
              onChange={(e) => setPage(e.target.value)}
            />
          </div>
          <div className="flex items-end">
            <Button
              type="button"
              variant="primary"
              disabled={!canRun}
              onClick={() =>
                debugMut.mutate({
                  assigneeId,
                  spaceId,
                  page: pageNum,
                })
              }
            >
              ยิง API และดึง JSON
            </Button>
          </div>
        </div>
        {filtersQ.isError && (
          <p className="mt-3 text-sm text-red-600">
            โหลดรายชื่อ user/space ไม่สำเร็จ: {filtersQ.error.message}
          </p>
        )}
      </AppCard>

      {lastResult && lastResult.kind === "ok" && (
        <>
          <AppCard className="p-4">
            <h2 className="mb-4 text-base font-semibold text-slate-900">
              สรุปคำขอ / ขอบเขต
            </h2>
            <dl className="grid gap-2 text-sm text-slate-700 sm:grid-cols-2">
              <div>
                <dt className="font-medium text-slate-500">Assignee</dt>
                <dd>
                  {lastResult.query.assigneeName} ({lastResult.query.assigneeId})
                </dd>
              </div>
              <div>
                <dt className="font-medium text-slate-500">Space selection</dt>
                <dd>{lastResult.query.spaceId}</dd>
              </div>
              <div>
                <dt className="font-medium text-slate-500">Page</dt>
                <dd>{lastResult.query.page}</dd>
              </div>
              <div>
                <dt className="font-medium text-slate-500">space_ids ที่ส่งไป API</dt>
                <dd className="break-all font-mono text-xs">
                  {lastResult.query.spaceIdsSentToApi.join(", ") || "—"}
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="font-medium text-slate-500">คำอธิบาย query (ไม่มี token)</dt>
                <dd className="break-all font-mono text-xs">
                  {lastResult.query.apiQueryDescription}
                </dd>
              </div>
              {lastResult.query.spaceIdsTruncated && (
                <div className="sm:col-span-2 rounded-md bg-amber-50 px-3 py-2 text-amber-900">
                  เลือก &quot;All&quot; แต่มี space ใน MST มากกว่า {25} — ส่งแค่ 25
                  แรกตามขีดจำกัด URL/API เดียวกับ sync
                </div>
              )}
            </dl>
          </AppCard>

          <AppCard className="p-4">
            <h2 className="mb-4 text-base font-semibold text-slate-900">
              สรุปโครงสร้าง JSON
            </h2>
            <div className="space-y-4 text-sm">
              <div>
                <p className="font-medium text-slate-600">Keys ระดับ response</p>
                <pre className="mt-1 max-h-32 overflow-auto rounded bg-slate-50 p-2 font-mono text-xs">
                  {JSON.stringify(lastResult.summary.responseTopLevelKeys, null, 2)}
                </pre>
              </div>
              <div>
                <p className="font-medium text-slate-600">
                  จำนวนงานในหน้านี้ (tasks.length)
                </p>
                <p className="font-mono text-slate-800">{lastResult.summary.taskCount}</p>
              </div>
              <div>
                <p className="font-medium text-slate-600">
                  Keys ระดับงานแรกใน tasks[] (ถ้ามี)
                </p>
                <pre className="mt-1 max-h-40 overflow-auto rounded bg-slate-50 p-2 font-mono text-xs">
                  {lastResult.summary.firstTaskTopLevelKeys
                    ? JSON.stringify(lastResult.summary.firstTaskTopLevelKeys, null, 2)
                    : "—"}
                </pre>
              </div>
              <div>
                <p className="font-medium text-slate-600">
                  ชื่อ custom field ที่ปรากฏในหน้านี้ (รวมทุกงาน)
                </p>
                <pre className="mt-1 max-h-40 overflow-auto rounded bg-slate-50 p-2 font-mono text-xs">
                  {JSON.stringify(lastResult.summary.customFieldNamesOnPage, null, 2)}
                </pre>
              </div>
              <div>
                <p className="font-medium text-slate-600">
                  custom_fields — id, name, type, รูปแบบ value
                </p>
                <pre className="mt-1 max-h-64 overflow-auto rounded bg-slate-50 p-2 font-mono text-xs">
                  {JSON.stringify(lastResult.summary.customFieldsInventory, null, 2)}
                </pre>
              </div>
            </div>
          </AppCard>

          <AppCard className="p-4">
            <h2 className="mb-4 text-base font-semibold text-slate-900">
              Raw JSON ทั้งก้อน (response body)
            </h2>
            <pre className="max-h-[560px] overflow-auto rounded bg-slate-900 p-4 font-mono text-xs text-slate-100">
              {jsonText}
            </pre>
          </AppCard>
        </>
      )}

      {lastResult &&
        (lastResult.kind === "client_error" ||
          lastResult.kind === "skipped" ||
          lastResult.kind === "error") && (
          <AppCard className="p-4">
            <h2 className="mb-4 text-base font-semibold text-slate-900">ผลลัพธ์</h2>
            <p className="text-sm text-slate-700">
              {lastResult.kind === "client_error" && lastResult.message}
              {lastResult.kind === "skipped" && lastResult.message}
              {lastResult.kind === "error" && (
                <>
                  HTTP {lastResult.status}
                  <pre className="mt-2 max-h-64 overflow-auto rounded bg-red-50 p-2 font-mono text-xs text-red-900">
                    {lastResult.body}
                  </pre>
                </>
              )}
            </p>
          </AppCard>
        )}
    </div>
  );
}
