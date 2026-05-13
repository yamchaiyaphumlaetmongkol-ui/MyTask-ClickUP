"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import {
  POINT_DISPLAY_DECIMAL_MAX,
  POINT_DISPLAY_DECIMAL_MIN,
  clampPointFractionDigits,
} from "~/lib/pointDisplayFormat";

const STORAGE_KEY = "ss-my-task:point-display-decimals";

type PointDisplayContextValue = {
  fractionDigits: number;
  setFractionDigits: (n: number) => void;
};

const PointDisplayContext = createContext<PointDisplayContextValue | null>(null);

export function PointDisplayProvider({ children }: { children: ReactNode }) {
  const [fractionDigits, setState] = useState<number>(POINT_DISPLAY_DECIMAL_MIN);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw == null) return;
      setState(clampPointFractionDigits(Number.parseInt(raw, 10)));
    } catch {
      /* ignore */
    }
  }, []);

  const setFractionDigits = useCallback((n: number) => {
    const v = clampPointFractionDigits(n);
    setState(v);
    try {
      localStorage.setItem(STORAGE_KEY, String(v));
    } catch {
      /* ignore */
    }
  }, []);

  const value = useMemo(
    () => ({ fractionDigits, setFractionDigits }),
    [fractionDigits, setFractionDigits],
  );

  return (
    <PointDisplayContext.Provider value={value}>{children}</PointDisplayContext.Provider>
  );
}

export function usePointDisplay(): PointDisplayContextValue {
  const ctx = useContext(PointDisplayContext);
  if (!ctx) {
    throw new Error("usePointDisplay must be used within PointDisplayProvider");
  }
  return ctx;
}

const DECIMAL_OPTIONS = Array.from(
  { length: POINT_DISPLAY_DECIMAL_MAX - POINT_DISPLAY_DECIMAL_MIN + 1 },
  (_, i) => i + POINT_DISPLAY_DECIMAL_MIN,
);

type PointFractionDigitsSelectProps = {
  id?: string;
  className?: string;
};

export function PointFractionDigitsSelect({ id, className }: PointFractionDigitsSelectProps) {
  const { fractionDigits, setFractionDigits } = usePointDisplay();

  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500">
        ทศนิยม (แสดงผล)
      </label>
      <select
        id={id}
        value={fractionDigits}
        onChange={(e) => setFractionDigits(Number(e.target.value))}
        className="w-full min-w-[5.5rem] rounded-md border border-slate-300 bg-white px-2 py-1.5 text-sm text-slate-900"
        aria-label="จำนวนตำแหน่งทศนิยมสำหรับแสดงคะแนน"
      >
        {DECIMAL_OPTIONS.map((d) => (
          <option key={d} value={d}>
            {d}
          </option>
        ))}
      </select>
    </div>
  );
}
