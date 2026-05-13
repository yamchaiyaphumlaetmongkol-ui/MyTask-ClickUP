import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { PersistStorage, StorageValue } from "zustand/middleware/persist";

import {
  TASK_STATUS_SELECTION_STORAGE_KEY,
  type TaskStatusSelectionStored,
  readTaskStatusSelection,
  writeTaskStatusSelection,
} from "~/lib/taskStatusFilterStorage";

/** Slice written to localStorage (legacy shape, same key as pre-Zustand). */
export type TaskStatusFilterPersistedState = {
  selection: TaskStatusSelectionStored | null;
};

type TaskStatusFilterStore = TaskStatusFilterPersistedState & {
  setSelection: (next: TaskStatusSelectionStored | null) => void;
};

function readLegacyPersisted(): StorageValue<TaskStatusFilterPersistedState> | null {
  if (typeof window === "undefined") return null;
  const stored = readTaskStatusSelection();
  return { state: { selection: stored }, version: 0 };
}

function writeLegacyPersisted(value: StorageValue<TaskStatusFilterPersistedState>): void {
  if (typeof window === "undefined") return;
  const sel = value.state.selection;
  if (sel == null) {
    try {
      window.localStorage.removeItem(TASK_STATUS_SELECTION_STORAGE_KEY);
    } catch {
      /* ignore */
    }
    return;
  }
  writeTaskStatusSelection(sel);
}

const legacyTaskStatusSelectionStorage: PersistStorage<TaskStatusFilterPersistedState> =
  {
    getItem: () => readLegacyPersisted(),
    setItem: (_name, value) => {
      writeLegacyPersisted(value);
    },
    removeItem: () => {
      if (typeof window === "undefined") return;
      try {
        window.localStorage.removeItem(TASK_STATUS_SELECTION_STORAGE_KEY);
      } catch {
        /* ignore */
      }
    },
  };

export const useTaskStatusFilterStore = create<TaskStatusFilterStore>()(
  persist(
    (set) => ({
      selection: null,
      setSelection: (next) => set({ selection: next }),
    }),
    {
      name: TASK_STATUS_SELECTION_STORAGE_KEY,
      storage: legacyTaskStatusSelectionStorage,
      partialize: (s) => ({ selection: s.selection }),
    },
  ),
);
