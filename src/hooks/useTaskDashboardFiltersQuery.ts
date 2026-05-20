"use client";

import { keepPreviousData } from "@tanstack/react-query";

import { api } from "~/utils/api";

/** โหลด members/spaces/taskStatuses — คง data ชุดล่าสุดระหว่างสลับหน้า/refetch (กันช่อง filter หาย) */
export function useTaskDashboardFiltersQuery() {
  return api.taskDashboard.getFilters.useQuery(undefined, {
    staleTime: 5 * 60_000,
    refetchOnWindowFocus: false,
    placeholderData: keepPreviousData,
  });
}
