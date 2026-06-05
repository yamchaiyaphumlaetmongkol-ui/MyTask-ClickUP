"use client";

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";

export type CheckboxMultiSelectItem = {
  id: string;
  label: string;
};

type MenuPosition = {
  top: number;
  left: number;
  width: number;
  maxHeight: number;
};

type CheckboxMultiSelectDropdownProps = {
  label: string;
  items: CheckboxMultiSelectItem[];
  selectedIds: Set<string>;
  onChange: (next: Set<string>) => void;
  allLabel?: string;
  placeholder?: string;
  minWidthClassName?: string;
  disabled?: boolean;
};

const MENU_GAP_PX = 4;
const MENU_MAX_HEIGHT_PX = 288;

function computeMenuPosition(trigger: HTMLElement): MenuPosition {
  const rect = trigger.getBoundingClientRect();
  const top = rect.bottom + MENU_GAP_PX;
  const viewportPadding = 8;
  const maxHeight = Math.min(
    MENU_MAX_HEIGHT_PX,
    Math.max(120, window.innerHeight - top - viewportPadding),
  );
  return {
    top,
    left: rect.left,
    width: rect.width,
    maxHeight,
  };
}

export function CheckboxMultiSelectDropdown({
  label,
  items,
  selectedIds,
  onChange,
  allLabel = "ทั้งหมด",
  placeholder = "เลือก…",
  minWidthClassName = "min-w-[14rem]",
  disabled,
}: CheckboxMultiSelectDropdownProps) {
  const [open, setOpen] = useState(false);
  const [menuPosition, setMenuPosition] = useState<MenuPosition | null>(null);
  const blurTimer = useRef<number | null>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const allSelected = items.length > 0 && items.every((i) => selectedIds.has(i.id));
  const noneSelected = selectedIds.size === 0;

  const triggerLabel = useMemo(() => {
    if (items.length === 0) return placeholder;
    if (noneSelected) return placeholder;
    if (allSelected) return allLabel;
    if (selectedIds.size === 1) {
      const id = [...selectedIds][0];
      return items.find((i) => i.id === id)?.label ?? `${selectedIds.size} รายการ`;
    }
    return `${selectedIds.size} รายการ`;
  }, [allLabel, allSelected, items, noneSelected, placeholder, selectedIds]);

  const updateMenuPosition = useCallback(() => {
    const el = triggerRef.current;
    if (!el) return;
    setMenuPosition(computeMenuPosition(el));
  }, []);

  const openMenu = useCallback(() => {
    if (disabled) return;
    if (blurTimer.current) {
      window.clearTimeout(blurTimer.current);
      blurTimer.current = null;
    }
    setOpen(true);
  }, [disabled]);

  const toggleItem = useCallback(
    (id: string) => {
      const next = new Set(selectedIds);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      onChange(next);
    },
    [onChange, selectedIds],
  );

  const toggleAll = useCallback(() => {
    if (allSelected) {
      onChange(new Set());
    } else {
      onChange(new Set(items.map((i) => i.id)));
    }
  }, [allSelected, items, onChange]);

  useLayoutEffect(() => {
    if (!open || disabled) {
      setMenuPosition(null);
      return;
    }
    updateMenuPosition();
  }, [open, disabled, updateMenuPosition]);

  useEffect(() => {
    if (!open || disabled) return;

    window.addEventListener("scroll", updateMenuPosition, true);
    window.addEventListener("resize", updateMenuPosition);
    return () => {
      window.removeEventListener("scroll", updateMenuPosition, true);
      window.removeEventListener("resize", updateMenuPosition);
    };
  }, [open, disabled, updateMenuPosition]);

  const menuPanel =
    open && !disabled && menuPosition ? (
      <div
        className="z-50 overflow-auto rounded-lg border border-slate-200 bg-white py-1 shadow-lg"
        style={{
          position: "fixed",
          top: menuPosition.top,
          left: menuPosition.left,
          width: menuPosition.width,
          maxHeight: menuPosition.maxHeight,
        }}
      >
        {items.length === 0 ? (
          <div className="px-3 py-2 text-sm text-slate-500">ไม่มีรายการ</div>
        ) : (
          <>
            <label
              className="flex cursor-pointer items-center gap-2 border-b border-slate-100 px-3 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50"
              onMouseDown={(e) => e.preventDefault()}
            >
              <input
                type="checkbox"
                checked={allSelected}
                onChange={toggleAll}
                className="h-4 w-4 rounded border-slate-300 text-sky-600 focus:ring-sky-500"
              />
              <span>{allLabel}</span>
            </label>
            {items.map((item) => (
              <label
                key={item.id}
                className="flex cursor-pointer items-center gap-2 px-3 py-2 text-sm text-slate-800 hover:bg-slate-50"
                onMouseDown={(e) => e.preventDefault()}
              >
                <input
                  type="checkbox"
                  checked={selectedIds.has(item.id)}
                  onChange={() => toggleItem(item.id)}
                  className="h-4 w-4 rounded border-slate-300 text-sky-600 focus:ring-sky-500"
                />
                <span className="truncate">{item.label}</span>
              </label>
            ))}
          </>
        )}
      </div>
    ) : null;

  return (
    <label className="flex flex-col gap-1 text-xs font-semibold uppercase text-slate-500">
      {label}
      <div
        className={["relative", minWidthClassName].join(" ")}
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            setOpen(false);
            triggerRef.current?.blur();
          }
        }}
      >
        <button
          ref={triggerRef}
          type="button"
          onClick={() => (open ? setOpen(false) : openMenu())}
          onBlur={() => {
            blurTimer.current = window.setTimeout(() => {
              setOpen(false);
            }, 120);
          }}
          disabled={disabled}
          className="flex w-full items-center justify-between rounded-lg border border-slate-200 bg-white px-3 py-2 text-left text-sm font-normal text-slate-900 disabled:opacity-50"
        >
          <span className={noneSelected ? "text-slate-400" : "truncate"}>{triggerLabel}</span>
          <ChevronIcon className="ml-2 h-4 w-4 shrink-0 text-slate-400" open={open} />
        </button>
      </div>
      {typeof document !== "undefined" && menuPanel
        ? createPortal(menuPanel, document.body)
        : null}
    </label>
  );
}

function ChevronIcon({ className, open }: { className?: string; open: boolean }) {
  return (
    <svg
      className={[className, open ? "rotate-180" : ""].filter(Boolean).join(" ")}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
      aria-hidden
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
    </svg>
  );
}
