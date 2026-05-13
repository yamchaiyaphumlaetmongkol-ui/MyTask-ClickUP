"use client";

import { useCallback, useMemo, useState } from "react";

import { AvatarThumb } from "~/components/ui";
import { api } from "~/utils/api";

export type MstUserLinkFormProps = {
  /** แสดงปุ่ม Skip (onboarding) */
  showSkip?: boolean;
  /** หลังผูกสำเร็จ */
  onLinked?: () => void;
  /** หลังกด Skip สำเร็จ */
  onSkipped?: () => void;
};

/**
 * เลือก MST_USER ได้หนึ่งคน — ค้นหา + เลือกรายการ + ยืนยัน / Skip
 */
export function MstUserLinkForm({
  showSkip = false,
  onLinked,
  onSkipped,
}: MstUserLinkFormProps) {
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const trimmed = useMemo(() => search.trim(), [search]);

  const listQ = api.userIdentity.searchMstUsers.useQuery(
    { query: trimmed.length > 0 ? trimmed : undefined, take: 80 },
    {
      staleTime: 15_000,
      refetchOnWindowFocus: false,
      retry: 1,
    },
  );

  const utils = api.useUtils();

  const linkMut = api.userIdentity.linkMstUser.useMutation({
    onSuccess: async () => {
      setFormError(null);
      await utils.userIdentity.getMe.invalidate();
      onLinked?.();
    },
    onError: (e) => {
      setFormError(e.message ?? "ผูกตัวตนไม่สำเร็จ");
    },
  });

  const skipMut = api.userIdentity.skipMstUserLink.useMutation({
    onSuccess: async () => {
      setFormError(null);
      await utils.userIdentity.getMe.invalidate();
      onSkipped?.();
    },
    onError: (e) => {
      setFormError(e.message ?? "บันทึกการข้ามไม่สำเร็จ");
    },
  });

  const handleConfirm = useCallback(() => {
    setFormError(null);
    if (!selectedId) {
      setFormError("กรุณาเลือกผู้ใช้จากรายการก่อน");
      return;
    }
    linkMut.mutate({ mstUserId: selectedId });
  }, [linkMut, selectedId]);

  const busy = linkMut.isPending || skipMut.isPending;

  return (
    <div className="mx-auto w-full max-w-lg space-y-4">
      <div>
        <label
          htmlFor="mst-user-search"
          className="mb-1 block text-sm font-medium text-slate-700"
        >
          ค้นหา
        </label>
        <input
          id="mst-user-search"
          type="search"
          autoComplete="off"
          placeholder="พิมพ์เพื่อค้นหา"
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 shadow-sm focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {listQ.isError && (
        <p
          className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800"
          role="alert"
        >
          {listQ.error.message ?? "โหลดรายการไม่สำเร็จ"}
        </p>
      )}

      <div className="max-h-72 overflow-y-auto rounded-lg border border-slate-200 bg-white shadow-inner">
        {listQ.isLoading ? (
          <p className="px-4 py-8 text-center text-sm text-slate-500">กำลังโหลด…</p>
        ) : (listQ.data?.length ?? 0) === 0 ? (
          <p className="px-4 py-8 text-center text-sm text-slate-500">
            ไม่พบรายการ Active ตามเงื่อนไข
          </p>
        ) : (
          <ul className="divide-y divide-slate-100">
            {listQ.data?.map((u) => {
              const checked = selectedId === u.id;
              return (
                <li key={u.id}>
                  <label className="flex cursor-pointer items-center gap-3 px-3 py-2.5 hover:bg-slate-50">
                    <input
                      type="radio"
                      name="mst-user-pick"
                      className="shrink-0"
                      checked={checked}
                      onChange={() => setSelectedId(u.id)}
                    />
                    <AvatarThumb
                      label={u.name}
                      imageUrl={u.profilePictureUrl}
                      sizeClassName="h-9 w-9"
                      textClassName="text-xs font-bold"
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block font-medium text-slate-900">{u.name}</span>
                      <span className="block truncate text-xs text-slate-500">
                        ID: {u.id}
                        {u.role ? ` · ${u.role}` : ""}
                        {u.company ? ` · ${u.company}` : ""}
                      </span>
                    </span>
                  </label>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {formError && (
        <p
          className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800"
          role="alert"
        >
          {formError}
        </p>
      )}

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          className="rounded-lg bg-sky-600 px-4 py-2 text-sm font-medium text-white hover:bg-sky-700 disabled:opacity-50"
          onClick={handleConfirm}
          disabled={busy || !selectedId}
        >
          {linkMut.isPending ? "กำลังบันทึก…" : "ยืนยันผูกตัวตน"}
        </button>
        {showSkip && (
          <button
            type="button"
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50 disabled:opacity-50"
            onClick={() => {
              setFormError(null);
              skipMut.mutate();
            }}
            disabled={busy}
          >
            {skipMut.isPending ? "กำลังดำเนินการ…" : "Skip — เข้าใช้งานก่อน"}
          </button>
        )}
      </div>
    </div>
  );
}
