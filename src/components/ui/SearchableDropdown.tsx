"use client";

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";

import { AvatarThumb } from "./AvatarThumb";

export type SearchableDropdownItem = {
  id: string;
  label: string;
  meta?: string;
  /** ถ้าไม่ใส่ property นี้ = ไม่แสดงวงรูป; ถ้าใส่ null = แสดง initials */
  imageUrl?: string | null;
};

type MenuPosition = {
  top: number;
  left: number;
  width: number;
  maxHeight: number;
};

type SearchableDropdownProps = {
  label: string;
  items: SearchableDropdownItem[];
  valueId: string;
  onChange: (id: string) => void;
  placeholder?: string;
  emptyText?: string;
  minWidthClassName?: string;
  disabled?: boolean;
};

const MENU_GAP_PX = 4;
const MENU_MAX_HEIGHT_PX = 288;

function computeMenuPosition(input: HTMLInputElement): MenuPosition {
  const rect = input.getBoundingClientRect();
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

export function SearchableDropdown({
  label,
  items,
  valueId,
  onChange,
  placeholder = "กดเพื่อเลือก…",
  emptyText = "ไม่พบผล",
  minWidthClassName = "min-w-[14rem]",
  disabled,
}: SearchableDropdownProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [menuPosition, setMenuPosition] = useState<MenuPosition | null>(null);
  const blurTimer = useRef<number | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const selected = useMemo(
    () => items.find((i) => i.id === valueId) ?? null,
    [items, valueId],
  );

  const showSelectedAvatar = selected && selected.imageUrl !== undefined;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((i) => {
      const hay = `${i.label} ${i.meta ?? ""}`.toLowerCase();
      return hay.includes(q);
    });
  }, [items, query]);

  const updateMenuPosition = useCallback(() => {
    const el = inputRef.current;
    if (!el) return;
    setMenuPosition(computeMenuPosition(el));
  }, []);

  const openMenu = useCallback(() => {
    if (blurTimer.current) {
      window.clearTimeout(blurTimer.current);
      blurTimer.current = null;
    }
    setQuery("");
    setOpen(true);
  }, []);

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
        className="z-50 overflow-auto rounded-lg border border-slate-200 bg-white shadow-lg"
        style={{
          position: "fixed",
          top: menuPosition.top,
          left: menuPosition.left,
          width: menuPosition.width,
          maxHeight: menuPosition.maxHeight,
        }}
      >
        {filtered.length === 0 ? (
          <div className="px-3 py-2 text-sm text-slate-500">{emptyText}</div>
        ) : (
          filtered.map((i) => (
            <button
              key={i.id}
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => {
                onChange(i.id);
                setQuery("");
                setOpen(false);
                inputRef.current?.blur();
              }}
              className={[
                "flex w-full items-center justify-between gap-2 px-3 py-2 text-left text-sm",
                i.id === valueId
                  ? "bg-slate-100 text-slate-900"
                  : "hover:bg-slate-50",
              ].join(" ")}
            >
              <span className="flex min-w-0 flex-1 items-center gap-2">
                {i.imageUrl !== undefined ? (
                  <AvatarThumb
                    label={i.label}
                    imageUrl={i.imageUrl}
                    sizeClassName="h-7 w-7"
                    textClassName="text-[10px] font-bold"
                  />
                ) : null}
                <span className="truncate">{i.label}</span>
              </span>
              {i.meta ? (
                <span className="shrink-0 text-xs text-slate-500">{i.meta}</span>
              ) : null}
            </button>
          ))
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
            inputRef.current?.blur();
          }
        }}
      >
        <div className="relative">
          {showSelectedAvatar && !open ? (
            <span className="pointer-events-none absolute left-2.5 top-1/2 z-[1] -translate-y-1/2">
              <AvatarThumb
                label={selected!.label}
                imageUrl={selected!.imageUrl}
                sizeClassName="h-6 w-6"
                textClassName="text-[9px] font-bold"
              />
            </span>
          ) : null}
          <input
            ref={inputRef}
            value={open ? query : (selected?.label ?? "")}
            onChange={(e) => {
              setQuery(e.target.value);
              setOpen(true);
              requestAnimationFrame(updateMenuPosition);
            }}
            onFocus={openMenu}
            onBlur={() => {
              blurTimer.current = window.setTimeout(() => {
                setOpen(false);
              }, 120);
            }}
            placeholder={placeholder}
            disabled={disabled}
            className={[
              "w-full rounded-lg border border-slate-200 bg-white py-2 text-sm font-normal text-slate-900 placeholder:text-slate-400 disabled:opacity-50",
              showSelectedAvatar && !open ? "pl-10 pr-3" : "px-3",
            ].join(" ")}
          />
        </div>
      </div>
      {typeof document !== "undefined" && menuPanel
        ? createPortal(menuPanel, document.body)
        : null}
    </label>
  );
}
