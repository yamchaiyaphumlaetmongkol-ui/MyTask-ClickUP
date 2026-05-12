"use client";

import { useCallback, useMemo, useState, useEffect } from "react";

import { AppCard, DataTable, StatusPill, type DataTableColumn, LoadingOverlay, useAlert, Button, Input, PageHeader } from "~/components/ui";
import type { RouterOutputs } from "~/utils/api";
import { api } from "~/utils/api";

type SpacesPayload = RouterOutputs["clickup"]["getTeamSpaces"];
type SpaceRow = Extract<SpacesPayload, { kind: "ok" }>["spaces"][number];

export function ClickupSpaceScopeScreen() {
  const { showAlert } = useAlert();
  const { data, isLoading, isError, error, refetch, isFetching } =
    api.clickup.getTeamSpaces.useQuery(undefined, {
      staleTime: 60_000,
      refetchOnWindowFocus: false,
    });

  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Set<string>>(new Set());

  // Initialize selected from existing MST_SPACE scope
  useEffect(() => {
    if (data?.kind === "ok") {
      const initial = new Set(
        data.spaces.filter((s) => s.isInMstSpace).map((s) => s.id)
      );
      setSelected(initial);
    }
  }, [data]);
  const utils = api.useUtils();
  const saveScope = api.clickup.saveSpaceScope.useMutation({
    onSuccess: async (result) => {
      await utils.clickup.getTeamSpaces.invalidate();
      showAlert(
        `บันทึก MST_SPACE สำเร็จ ${result.saved} Project`, "success"
      );
    },
    onError: (err) => {
      showAlert(`บันทึกล้มเหลว: ${err.message}`, "error");
    },
  });
  const replaceScope = api.clickup.replaceSpaceScope.useMutation({
    onSuccess: async (result) => {
      await utils.clickup.getTeamSpaces.invalidate();
      showAlert(
        `แทนที่ scope ใน MST_SPACE สำเร็จ ${result.replaced} Project`, "success"
      );
    },
    onError: (err) => {
      showAlert(`แทนที่ scope ล้มเหลว: ${err.message}`, "error");
    },
  });

  const spaces = useMemo(
    () => (data?.kind === "ok" ? data.spaces : []),
    [data],
  );
  const teamName = data?.kind === "ok" ? data.teamName : "";

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return spaces;
    return spaces.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.key.toLowerCase().includes(q) ||
        s.owner.toLowerCase().includes(q),
    );
  }, [spaces, query]);

  const toggle = useCallback((id: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const selectAllInList = useCallback(() => {
    setSelected(new Set(spaces.map((s) => s.id)));
  }, [spaces]);

  const toggleSelectAllInView = useCallback(() => {
    setSelected((prev) => {
      if (filtered.length === 0) return prev;
      const everyInView = filtered.every((s) => prev.has(s.id));
      const next = new Set(prev);
      if (everyInView) {
        for (const s of filtered) next.delete(s.id);
      } else {
        for (const s of filtered) next.add(s.id);
      }
      return next;
    });
  }, [filtered]);

  const allInViewSelected = useMemo(
    () =>
      filtered.length > 0 && filtered.every((s) => selected.has(s.id)),
    [filtered, selected],
  );

  const applyFilterToSelection = useCallback(() => {
    setSelected(new Set(filtered.map((s) => s.id)));
  }, [filtered]);

  const confirmSelection = useCallback(() => {
    if (data?.kind !== "ok") return;

    const currentlyInMstSpace = new Set(
      data.spaces.filter((s) => s.isInMstSpace).map((s) => s.id)
    );

    const toSave = data.spaces.filter((s) => selected.has(s.id));
    const toDelete = Array.from(currentlyInMstSpace).filter(
      (id) => !selected.has(id)
    );

    if (toSave.length === 0 && toDelete.length === 0) {
      showAlert("ไม่มีการเปลี่ยนแปลง", "info");
      return;
    }

    const message = [
      toSave.length > 0 ? `เพิ่ม/อัปเดต ${toSave.length} Project` : "",
      toDelete.length > 0 ? `ลบออก ${toDelete.length} Project` : "",
    ]
      .filter(Boolean)
      .join(" และ ");

    if (!window.confirm(`ยืนยันการบันทึกการเปลี่ยนแปลง: ${message}?`)) {
      return;
    }

    saveScope.mutate({
      spaces: toSave.map((s) => ({
        id: s.id,
        name: s.name,
        key: s.key,
        owner: s.owner,
        status: s.status,
      })),
      spaceIdsToDelete: toDelete,
    });
  }, [data, saveScope, selected, showAlert]);

  const replaceSelection = useCallback(() => {
    const selectedRows = spaces.filter((s) => selected.has(s.id));
    if (selectedRows.length === 0) return;
    replaceScope.mutate({
      spaces: selectedRows.map((s) => ({
        id: s.id,
        name: s.name,
        key: s.key,
        owner: s.owner,
        status: s.status,
      })),
    });
  }, [replaceScope, selected, spaces]);

  const selectedInView = useMemo(
    () => filtered.filter((s) => selected.has(s.id)).length,
    [filtered, selected],
  );
  const columns = useMemo<DataTableColumn<SpaceRow>[]>(
    () => [
      {
        key: "selector",
        header: (
          <input
            type="checkbox"
            checked={allInViewSelected}
            disabled={filtered.length === 0}
            onChange={toggleSelectAllInView}
            className="h-4 w-4 rounded border-slate-300 text-sky-600 focus:ring-sky-500 disabled:opacity-40"
            aria-label="เลือกทั้งหมดในมุมมองนี้"
          />
        ),
        thClassName: "w-10",
        render: (row) => (
          <input
            type="checkbox"
            checked={selected.has(row.id)}
            onChange={() => toggle(row.id)}
            className="h-4 w-4 rounded border-slate-300 text-sky-600 focus:ring-sky-500"
            aria-label={`เลือก ${row.name}`}
          />
        ),
      },
      {
        key: "name",
        header: "Project name",
        render: (row) => <span className="font-medium text-slate-900">{row.name}</span>,
      },
      {
        key: "key",
        header: "Key",
        render: (row) => <span className="font-mono text-sm text-slate-800">{row.key}</span>,
      },
      { key: "owner", header: "Owner", render: (row) => <span>{row.owner}</span> },
      {
        key: "status",
        header: "Status",
        render: (row) => (
          <StatusPill
            label={row.status}
            tone={row.status === "Archived" ? "danger" : "success"}
          />
        ),
      },
    ],
    [allInViewSelected, filtered.length, selected, toggle, toggleSelectAllInView],
  );

  return (
    <div className="mx-auto w-full max-w-[1200px] space-y-6 px-4 py-8">
      <LoadingOverlay isLoading={saveScope.isPending || replaceScope.isPending} showProgress={true} />
      <PageHeader
        title="กำหนด Space (Project) ที่จะดึงงาน"
        description="เลือก Space จาก ClickUp API — Key สร้างจากชื่อ (ClickUp ไม่มีรหัสย่อแบบ Jira)"
      />

      <AppCard className="flex flex-col gap-4 p-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0 flex-1 space-y-2">
          <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
            ค้นหา
            <div className="mt-1 max-w-md">
              <Input
                type="search"
                icon={<SearchIcon className="h-4 w-4" />}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="ค้นหา Project..."
                aria-label="ค้นหา Project"
              />
            </div>
          </label>
          {teamName ? (
            <p className="text-xs text-slate-500">
              Workspace: <span className="font-medium text-slate-700">{teamName}</span>
              {isFetching ? " · กำลังโหลด…" : null}
            </p>
          ) : null}
        </div>
        {/* <div className="flex shrink-0 flex-wrap gap-2 sm:justify-end">
          <button
            type="button"
            onClick={selectAllInList}
            disabled={!spaces.length || isLoading}
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50 disabled:opacity-50"
          >
            Select All
          </button>
          <button
            type="button"
            onClick={applyFilterToSelection}
            disabled={!filtered.length || isLoading}
            className="rounded-lg border border-sky-600 bg-sky-600 px-4 py-2 text-sm font-medium text-white hover:bg-sky-700 disabled:opacity-50"
          >
            Apply
          </button>
        </div> */}
      </AppCard>

      {isLoading && (
        <p className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-8 text-center text-sm text-slate-500">
          กำลังโหลด Space จาก ClickUp…
        </p>
      )}
      {isError && (
        <p
          className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
          role="alert"
        >
          {error.message}
        </p>
      )}
      {!isLoading && !isError && data?.kind === "skipped" && (
        <p className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          {data.message}
        </p>
      )}
      {!isLoading && !isError && data?.kind === "error" && (
        <div
          className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
          role="alert"
        >
          <p className="font-medium">ClickUp API ล้มเหลว (HTTP {data.status})</p>
          <p className="mt-1 break-all text-xs">
            {data.body.slice(0, 500)}
            {data.body.length > 500 ? "…" : ""}
          </p>
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={() => void refetch()}
            className="mt-3"
          >
            ลองใหม่
          </Button>
        </div>
      )}

      {!isLoading && !isError && data?.kind === "ok" && (
        <>
          <AppCard className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-slate-600">
              Selected:{" "}
              <span className="font-semibold text-slate-900">{selected.size}</span>{" "}
              Projects
              {query.trim() ? (
                <span className="text-slate-500">
                  {" "}
                  (ในมุมมองนี้ {selectedInView})
                </span>
              ) : null}
            </p>
            <div className="flex flex-wrap gap-2">
              <Button
                type="button"
                variant="primary"
                onClick={confirmSelection}
                disabled={
                  selected.size === 0 ||
                  saveScope.isPending ||
                  replaceScope.isPending
                }
              >
                {saveScope.isPending ? "Saving..." : "Confirm Selection"}
              </Button>
              <Button
                type="button"
                variant="danger"
                onClick={replaceSelection}
                disabled={
                  selected.size === 0 ||
                  saveScope.isPending ||
                  replaceScope.isPending
                }
              >
                {replaceScope.isPending ? "Replacing..." : "Replace Scope"}
              </Button>
            </div>
          </AppCard>
          <DataTable<SpaceRow>
            columns={columns}
            rows={filtered}
            rowKey={(row) => row.id}
            emptyMessage="ไม่พบผลตามการค้นหา"
          />


        </>
      )}
    </div>
  );
}

function SearchIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
      aria-hidden
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
      />
    </svg>
  );
}
