"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/router";
import { useEffect, useRef } from "react";

import { api } from "~/utils/api";

const EXCLUDED_PATHS = new Set([
  "/link-identity",
  "/profile",
  "/auth/signout",
]);

/**
 * หลัง login: ถ้ายังไม่ผูก MST_USER และยังไม่ Skip — บังคับไปหน้าเลือกผูกตัวตน
 */
export function IdentityOnboardingGate({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const { status } = useSession();
  const redirected = useRef(false);

  const me = api.userIdentity.getMe.useQuery(undefined, {
    enabled: status === "authenticated",
    retry: 1,
    staleTime: 15_000,
    refetchOnWindowFocus: true,
  });

  useEffect(() => {
    redirected.current = false;
  }, [router.pathname]);

  useEffect(() => {
    if (status !== "authenticated") return;
    if (!router.isReady) return;
    if (EXCLUDED_PATHS.has(router.pathname)) return;
    if (me.isLoading || me.isFetching) return;
    if (me.isError) return;
    if (!me.data) return;
    if (me.data.mstUserId) return;
    if (me.data.linkSkipped) return;
    if (redirected.current) return;
    redirected.current = true;
    void router.replace("/link-identity");
  }, [status, router, me.isLoading, me.isFetching, me.isError, me.data]);

  return <>{children}</>;
}
