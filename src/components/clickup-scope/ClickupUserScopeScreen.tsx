"use client";

import { useCallback, useMemo, useState } from "react";

import type { RouterOutputs } from "~/utils/api";
import { api } from "~/utils/api";

type MembersPayload = RouterOutputs["clickup"]["getTeamMembers"];
type MemberRow = Extract<
  MembersPayload,
  { kind: "ok" }
>["members"][number];

export function ClickupUserScopeScreen() {
  const { data, isLoading, isError, error, refetch, isFetching } =
    api.clickup.getTeamMembers.useQuery(undefined, {
      staleTime: 60_000,
      refetchOnWindowFocus: false,
    });

  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Set<string>>(() => new Set());

  const members = data?.kind === "ok" ? data.members : [];
  const teamName = data?.kind === "ok" ? data.teamName : "";

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return members;
    return members.filter(
      (m) =>
        m.name.toLowerCase().includes(q) ||
        m.role.toLowerCase().includes(q) ||
        m.team.toLowerCase().includes(q),
    );
  }, [members, query]);

  const toggle = useCallback((id: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const selectAllInList = useCallback(() => {
    setSelected(new Set(members.map((m) => m.id)));
  }, [members]);

  /** หัวตาราง: เลือกทุกแถวในมุมมองปัจจุบัน / กดอีกครั้งเอาออกจากมุมมองนี้เท่านั้น */
  const toggleSelectAllInView = useCallback(() => {
    setSelected((prev) => {
      if (filtered.length === 0) return prev;
      const everyInView = filtered.every((m) => prev.has(m.id));
      const next = new Set(prev);
      if (everyInView) {
        for (const m of filtered) next.delete(m.id);
      } else {
        for (const m of filtered) next.add(m.id);
      }
      return next;
    });
  }, [filtered]);

  const allInViewSelected = useMemo(
    () =>
      filtered.length > 0 && filtered.every((m) => selected.has(m.id)),
    [filtered, selected],
  );

  const applyFilterToSelection = useCallback(() => {
    setSelected(new Set(filtered.map((m) => m.id)));
  }, [filtered]);

  const confirmSelection = useCallback(() => {
    const ids = [...selected];
    // eslint-disable-next-line no-console -- จุดต่อ pipeline กวาดข้อมูลภายหลัง
    console.log("[ClickUp scope] selected user ids:", ids);
    window.alert(`เลือกแล้ว ${ids.length} คน (ดูรายละเอียดใน console)`);
  }, [selected]);

  const selectedInView = useMemo(
    () => filtered.filter((m) => selected.has(m.id)).length,
    [filtered, selected],
  );

  return (
    <div className="mx-auto w-full max-w-[1200px] space-y-6 px-4 py-8">
      <header className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          กำหนดว่าจะกวาดข้อมูลใครบ้าง
        </h1>
        <p className="text-sm text-slate-600">
          เลือกสมาชิก workspace จาก ClickUp API — ค้นหา กรอง และยืนยันรายชื่อที่จะดึงข้อมูล
        </p>
      </header>

      <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0 flex-1 space-y-2">
          <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
            ค้นหา
            <div className="relative mt-1 max-w-md">
              <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                <SearchIcon className="h-4 w-4" />
              </span>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="ค้นหาชื่อ..."
                className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm font-normal text-slate-900 placeholder:text-slate-400"
                aria-label="ค้นหาชื่อ"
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
        <div className="flex shrink-0 flex-wrap gap-2 sm:justify-end">
          <button
            type="button"
            onClick={selectAllInList}
            disabled={!members.length || isLoading}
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
        </div>
      </div>

      {isLoading && (
        <p className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-8 text-center text-sm text-slate-500">
          กำลังโหลดจาก ClickUp…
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
          <button
            type="button"
            onClick={() => void refetch()}
            className="mt-3 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-800 hover:bg-slate-50"
          >
            ลองใหม่
          </button>
        </div>
      )}

      {!isLoading && !isError && data?.kind === "ok" && (
        <>
          <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
            <table className="w-full min-w-[640px] border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-100 text-left text-xs font-semibold uppercase tracking-wide text-slate-600">
                  <th className="w-10 px-3 py-2.5" scope="col">
                    <input
                      type="checkbox"
                      checked={allInViewSelected}
                      disabled={filtered.length === 0}
                      onChange={toggleSelectAllInView}
                      className="h-4 w-4 rounded border-slate-300 text-sky-600 focus:ring-sky-500 disabled:opacity-40"
                      aria-label="เลือกทั้งหมดในมุมมองนี้"
                    />
                  </th>
                  <th className="px-3 py-2.5" scope="col">
                    Name
                  </th>
                  <th className="px-3 py-2.5" scope="col">
                    Role
                  </th>
                  <th className="px-3 py-2.5" scope="col">
                    Team
                  </th>
                  <th className="px-3 py-2.5" scope="col">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.length === 0 ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-3 py-8 text-center text-slate-500"
                    >
                      ไม่พบผลตามการค้นหา
                    </td>
                  </tr>
                ) : (
                  filtered.map((row) => (
                    <MemberRowView
                      key={row.id}
                      row={row}
                      checked={selected.has(row.id)}
                      onToggle={() => toggle(row.id)}
                    />
                  ))
                )}
              </tbody>
            </table>
          </div>

          <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-slate-600">
              Selected:{" "}
              <span className="font-semibold text-slate-900">{selected.size}</span>{" "}
              คน
              {query.trim() ? (
                <span className="text-slate-500">
                  {" "}
                  (ในมุมมองนี้ {selectedInView} คน)
                </span>
              ) : null}
            </p>
            <button
              type="button"
              onClick={confirmSelection}
              disabled={selected.size === 0}
              className="rounded-lg border border-sky-600 bg-sky-600 px-4 py-2 text-sm font-medium text-white hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Confirm Selection
            </button>
          </div>
        </>
      )}
    </div>
  );
}

function MemberRowView({
  row,
  checked,
  onToggle,
}: {
  row: MemberRow;
  checked: boolean;
  onToggle: () => void;
}) {
  return (
    <tr className="hover:bg-slate-50/80">
      <td className="px-3 py-2">
        <input
          type="checkbox"
          checked={checked}
          onChange={onToggle}
          className="h-4 w-4 rounded border-slate-300 text-sky-600 focus:ring-sky-500"
          aria-label={`เลือก ${row.name}`}
        />
      </td>
      <td className="px-3 py-2 font-medium text-slate-900">{row.name}</td>
      <td className="px-3 py-2 text-slate-800">{row.role}</td>
      <td className="px-3 py-2 text-slate-800">{row.team}</td>
      <td className="px-3 py-2">
        <StatusBadge status={row.status} />
      </td>
    </tr>
  );
}

function StatusBadge({ status }: { status: MemberRow["status"] }) {
  if (status === "Pending") {
    return (
      <span className="inline-flex rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-medium text-amber-800 ring-1 ring-inset ring-amber-200">
        Pending
      </span>
    );
  }
  return (
    <span className="inline-flex rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-800 ring-1 ring-inset ring-emerald-200">
      Active
    </span>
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
