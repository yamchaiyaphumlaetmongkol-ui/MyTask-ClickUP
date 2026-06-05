"use client";

import { useEffect, useMemo, useRef, useState } from "react";

import {
  CheckboxMultiSelectDropdown,
  PointFractionDigitsSelect,
  YearDropdown,
} from "~/components/ui";
import { useTaskDashboardFiltersQuery } from "~/hooks/useTaskDashboardFiltersQuery";
import type { RouterOutputs } from "~/utils/api";
import { api } from "~/utils/api";

import { ClickupSpaceTeamPointDataTable } from "./ClickupSpaceTeamPointDataTable";

type SpaceTeamPointsReport = RouterOutputs["spaceTeamPoints"]["getReport"];
type SpaceGroup = SpaceTeamPointsReport["spaces"][number];

function isSpaceWithNoData(space: SpaceGroup): boolean {
  return space.allRow.total === 0;
}

export function ClickupSpaceTeamPointScreen() {
  const [year, setYear] = useState(2026);
  const [hideEmptySpaces, setHideEmptySpaces] = useState(true);
  const [selectedTeamIds, setSelectedTeamIds] = useState<Set<string>>(() => new Set());
  const [selectedSpaceIds, setSelectedSpaceIds] = useState<Set<string>>(() => new Set());
  const initializedTeams = useRef(false);
  const initializedSpaces = useRef(false);

  const teamsMetaQ = api.teamManagement.getTeams.useQuery(undefined, {
    staleTime: 60_000,
    refetchOnWindowFocus: false,
  });
  const filtersQ = useTaskDashboardFiltersQuery();

  const teamOptions = useMemo(
    () =>
      (teamsMetaQ.data ?? []).map((t) => ({
        value: String(t.id),
        label: t.teamName,
      })),
    [teamsMetaQ.data],
  );

  const spaceOptions = useMemo(
    () =>
      (filtersQ.data?.spaces ?? []).map((s) => ({
        value: s.id,
        label: s.name,
      })),
    [filtersQ.data?.spaces],
  );

  useEffect(() => {
    if (initializedTeams.current) return;
    if (teamOptions.length === 0) return;
    initializedTeams.current = true;
    setSelectedTeamIds(new Set(teamOptions.map((o) => o.value)));
  }, [teamOptions]);

  useEffect(() => {
    if (initializedSpaces.current) return;
    if (spaceOptions.length === 0) return;
    initializedSpaces.current = true;
    setSelectedSpaceIds(new Set(spaceOptions.map((o) => o.value)));
  }, [spaceOptions]);

  const allTeamsSelected =
    teamOptions.length > 0 &&
    teamOptions.every((o) => selectedTeamIds.has(o.value));

  const allSpacesSelected =
    spaceOptions.length > 0 &&
    spaceOptions.every((o) => selectedSpaceIds.has(o.value));

  const teamIdsForApi = useMemo((): number[] | null => {
    if (selectedTeamIds.size === 0) return null;
    if (allTeamsSelected) return [];
    return [...selectedTeamIds].map((id) => Number(id));
  }, [allTeamsSelected, selectedTeamIds]);

  const spaceIdsForApi = useMemo((): string[] | null => {
    if (selectedSpaceIds.size === 0) return null;
    if (allSpacesSelected) return [];
    return [...selectedSpaceIds];
  }, [allSpacesSelected, selectedSpaceIds]);

  const canQuery = teamIdsForApi !== null && spaceIdsForApi !== null;

  const { data, isLoading, isError, error } = api.spaceTeamPoints.getReport.useQuery(
    {
      year,
      teamIds: teamIdsForApi ?? [],
      spaceIds: spaceIdsForApi ?? [],
    },
    { staleTime: 30_000, enabled: canQuery },
  );

  const filterHint = useMemo(() => {
    if (selectedTeamIds.size === 0 && selectedSpaceIds.size === 0) {
      return "กรุณาเลือกอย่างน้อย 1 ทีม และ 1 Space";
    }
    if (selectedTeamIds.size === 0) return "กรุณาเลือกอย่างน้อย 1 ทีม";
    if (selectedSpaceIds.size === 0) return "กรุณาเลือกอย่างน้อย 1 Space";
    return null;
  }, [selectedSpaceIds.size, selectedTeamIds.size]);

  const emptySpaceCount = useMemo(
    () => (data?.spaces ?? []).filter(isSpaceWithNoData).length,
    [data?.spaces],
  );

  const displayReport = useMemo((): SpaceTeamPointsReport | null => {
    if (!data) return null;
    if (!hideEmptySpaces) return data;
    return {
      ...data,
      spaces: data.spaces.filter((s) => !isSpaceWithNoData(s)),
    };
  }, [data, hideEmptySpaces]);

  return (
    <div className="mx-auto w-[80%] max-w-none space-y-3 px-1 py-3">
      <header className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          คะแนนรวมตาม Space
        </h1>
        <p className="text-sm text-slate-600">
          สรุป Actual Point ตาม Space และทีมของผู้รับผิดชอบ แยกรายเดือน (ตาม due date)
        </p>
      </header>

      <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:flex-wrap sm:items-end">
        <div className="w-full sm:w-[250px]">
          <CheckboxMultiSelectDropdown
            label="Space"
            items={spaceOptions.map((o) => ({ id: o.value, label: o.label }))}
            selectedIds={selectedSpaceIds}
            onChange={setSelectedSpaceIds}
            allLabel="ทั้งหมด"
            minWidthClassName="w-full"
            disabled={filtersQ.isLoading}
          />
        </div>
        <div className="w-full sm:w-[250px]">
          <CheckboxMultiSelectDropdown
            label="ทีม"
            items={teamOptions.map((o) => ({ id: o.value, label: o.label }))}
            selectedIds={selectedTeamIds}
            onChange={setSelectedTeamIds}
            allLabel="ทั้งหมด"
            minWidthClassName="w-full"
            disabled={teamsMetaQ.isLoading}
          />
        </div>
        <div className="w-full sm:w-[150px]">
          <YearDropdown
            label="ปี"
            value={String(year)}
            onChange={(y) => setYear(Number(y))}
          />
        </div>
        <div className="w-full sm:w-[120px]">
          <PointFractionDigitsSelect
            id="space-team-points-decimals"
            className="w-full"
          />
        </div>
        <div className="flex w-full items-end sm:ml-auto sm:w-auto">
          <button
            type="button"
            onClick={() => setHideEmptySpaces((v) => !v)}
            disabled={!data}
            aria-pressed={hideEmptySpaces}
            className={[
              "rounded-lg border px-4 py-2 text-sm font-medium disabled:opacity-50",
              hideEmptySpaces
                ? "border-sky-600 bg-sky-600 text-white hover:bg-sky-700"
                : "border-slate-300 bg-white text-slate-800 hover:bg-slate-50",
            ].join(" ")}
          >
            {hideEmptySpaces ? "แสดง space ที่ไม่มีข้อมูล" : "ซ่อน space ที่ไม่มีข้อมูล"}
          </button>
        </div>
      </div>

      {hideEmptySpaces && emptySpaceCount > 0 && (
        <p className="text-xs text-slate-500">
          ซ่อน {emptySpaceCount} space ที่ไม่มีข้อมูล
        </p>
      )}

      {isError && (
        <p
          className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
          role="alert"
        >
          {error?.message ?? "โหลดรายงานไม่สำเร็จ"}
        </p>
      )}

      {!canQuery && filterHint && (
        <p className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-8 text-center text-sm text-amber-900">
          {filterHint}
        </p>
      )}

      {canQuery && isLoading && !data && (
        <p className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-8 text-center text-sm text-slate-500">
          กำลังโหลดรายงาน…
        </p>
      )}

      {canQuery && displayReport && displayReport.spaces.length > 0 && (
        <ClickupSpaceTeamPointDataTable report={displayReport} />
      )}

      {canQuery && displayReport && displayReport.spaces.length === 0 && (
        <p className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-8 text-center text-sm text-slate-500">
          {hideEmptySpaces && (data?.spaces.length ?? 0) > 0
            ? "ทุก space ที่เลือกไม่มีข้อมูล — กด「แสดง space ว่าง」เพื่อดูทั้งหมด"
            : "ไม่พบข้อมูลตามเงื่อนไขที่เลือก"}
        </p>
      )}
    </div>
  );
}
