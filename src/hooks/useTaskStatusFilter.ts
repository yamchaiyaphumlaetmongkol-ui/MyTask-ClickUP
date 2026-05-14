"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

import {
  selectionSetToStored,
  taskStatusOptionsToSelectionSet,
} from "~/lib/taskStatusFilterStorage";
import { useTaskStatusFilterStore } from "~/store/taskStatusFilterStore";

function useTaskStatusFilterStoreHydrated(): boolean {
  const [hydrated, setHydrated] = useState(
    () =>
      typeof window !== "undefined" &&
      useTaskStatusFilterStore.persist.hasHydrated(),
  );

  useEffect(() => {
    setHydrated(useTaskStatusFilterStore.persist.hasHydrated());
    const unsub = useTaskStatusFilterStore.persist.onFinishHydration(() => {
      setHydrated(true);
    });
    return unsub;
  }, []);

  return hydrated;
}

/**
 * Global persisted task-status filter (Zustand + legacy localStorage).
 * Use with `TaskStatusFilterBar` on screens that share `taskStatusOptions`.
 */
export function useTaskStatusFilter(taskStatusOptions: readonly string[]) {
  const selection = useTaskStatusFilterStore((s) => s.selection);
  const setSelection = useTaskStatusFilterStore((s) => s.setSelection);
  const isHydrated = useTaskStatusFilterStoreHydrated();

  const statusOptsKey = useMemo(
    () => [...taskStatusOptions].sort().join("\0"),
    [taskStatusOptions],
  );

  const statusSel = useMemo(() => {
    if (taskStatusOptions.length === 0) return new Set<string>();
    if (!isHydrated) return new Set(taskStatusOptions);
    return taskStatusOptionsToSelectionSet(taskStatusOptions, selection);
  }, [taskStatusOptions, selection, isHydrated, statusOptsKey]);

  const toggleStatus = useCallback(
    (status: string) => {
      if (!isHydrated || taskStatusOptions.length === 0) return;
      const current = taskStatusOptionsToSelectionSet(
        taskStatusOptions,
        selection,
      );
      const next = new Set(current);
      if (next.has(status)) next.delete(status);
      else next.add(status);
      const stored = selectionSetToStored(next, taskStatusOptions);
      if (stored) setSelection(stored);
    },
    [isHydrated, taskStatusOptions, selection, setSelection],
  );

  const selectAllStatuses = useCallback(() => {
    if (!isHydrated || taskStatusOptions.length === 0) return;
    setSelection({ v: 1, kind: "all" });
  }, [isHydrated, taskStatusOptions.length, setSelection]);

  const deselectAllStatuses = useCallback(() => {
    if (!isHydrated) return;
    setSelection({ v: 1, kind: "none" });
  }, [isHydrated, setSelection]);

  return {
    isHydrated,
    statusSel,
    toggleStatus,
    selectAllStatuses,
    deselectAllStatuses,
  };
}
