"use client";

import { useIsFetching, useIsMutating } from "@tanstack/react-query";

/**
 * Non-blocking loading badge: fixed top-right, does not capture pointer events.
 * Reflects in-flight tRPC/React Query fetches and mutations app-wide.
 */
export function TopRightQueryLoadingIndicator() {
  const fetching = useIsFetching();
  const mutating = useIsMutating();
  const active = fetching > 0 || mutating > 0;

  if (!active) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      className="pointer-events-none fixed top-4 right-4 z-[10000] flex items-center gap-2 rounded-full border border-slate-200 bg-white/95 px-3 py-1.5 text-xs font-medium text-slate-700 shadow-lg backdrop-blur-sm"
    >
      <span
        className="inline-block h-3.5 w-3.5 shrink-0 animate-spin rounded-full border-2 border-sky-600 border-t-transparent"
        aria-hidden
      />
      Loading…
    </div>
  );
}
