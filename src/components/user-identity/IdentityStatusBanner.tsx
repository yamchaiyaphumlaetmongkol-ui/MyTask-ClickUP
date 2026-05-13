"use client";

import Link from "next/link";
import { useSession } from "next-auth/react";

import { api } from "~/utils/api";

/**
 * แถบแจ้ง Who are you เมื่อผู้ใช้ Skip onboarding และยังไม่มี mstUserId
 */
export function IdentityStatusBanner() {
  const { status } = useSession();
  const me = api.userIdentity.getMe.useQuery(undefined, {
    enabled: status === "authenticated",
    staleTime: 30_000,
    refetchOnWindowFocus: true,
  });

  if (status !== "authenticated" || me.isLoading || me.isError || !me.data) {
    return null;
  }

  const show =
    !me.data.mstUserId && me.data.linkSkipped;

  if (!show) return null;

  return (
    <div className="border-b border-amber-200 bg-amber-50 px-4 py-2 text-center text-sm text-amber-950">
      <span className="font-medium">Who are you?</span>
      <span className="mx-1.5 text-amber-800">
        บัญชีนี้ยังไม่ผูกกับ MST_USER — กรุณาผูกตัวตน
      </span>
      <Link
        href="/profile"
        className="font-semibold text-amber-900 underline underline-offset-2 hover:text-amber-950"
      >
        Profile
      </Link>
    </div>
  );
}
