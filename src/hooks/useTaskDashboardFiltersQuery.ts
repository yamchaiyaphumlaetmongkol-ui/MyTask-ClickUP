"use client";

import { keepPreviousData } from "@tanstack/react-query";

import { api } from "~/utils/api";

type FiltersQueryOptions = {
  /** Task overview: กรอง status ตาม Space; ไม่ส่ง = ทุก space (Team Points) */
  spaceId?: string;
};

/** โหลด members/spaces/taskStatuses — คง data ชุดล่าสุดระหว่างสลับหน้า/refetch (กันช่อง filter หาย) */
export function useTaskDashboardFiltersQuery(options?: FiltersQueryOptions) {
  const spaceId = options?.spaceId;
  return api.taskDashboard.getFilters.useQuery(
    spaceId !== undefined ? { spaceId } : undefined,
    {
      staleTime: 5 * 60_000,
      refetchOnWindowFocus: false,
      placeholderData: keepPreviousData,
    },
  );
}
