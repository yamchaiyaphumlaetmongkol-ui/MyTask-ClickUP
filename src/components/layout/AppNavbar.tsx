"use client";

import { useRouter } from "next/router";
import { signIn, useSession } from "next-auth/react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { IdentityStatusBanner } from "~/components/user-identity";

export type NavbarLink = {
  label: string;
  href: string;
};

export type NavbarGroup = {
  label: string;
  items: NavbarLink[];
};

const defaultNavGroups: NavbarGroup[] = [
  {
    label: "รายงาน",
    items: [
      { label: "ภาพรวม", href: "/" },
      { label: "คะแนนทีม", href: "/team-points" },
      { label: "รายงานการใช้งาน Resource อิงตาม Customer", href: "/clickup-space-team-points" },
      { label: "ตารางแสดงงาน", href: "/availability" },
    ],
  },
  {
    label: "งาน",
    items: [{ label: "สร้างงาน", href: "/create-task" }],
  },
  {
    label: "ตั้งค่า",
    items: [
      { label: "ตั้งค่าทีม", href: "/team-setup" },
      { label: "ขอบเขต user", href: "/clickup-scope" },
      { label: "ขอบเขต Space", href: "/clickup-spaces" },
      { label: "ดูข้อมูล", href: "/data-viewer" },
    ],
  },
];

const profileLink: NavbarLink = { label: "ข้อมูลส่วนตัว", href: "/profile" };

/** แบนรายการสำหรับ backward compat */
const defaultFlatLinks: NavbarLink[] = [
  ...defaultNavGroups.flatMap((g) => g.items),
  profileLink,
];

type AppNavbarProps = {
  brand?: string;
  /** ถ้าส่งมา จะแสดงแบบแถวเดียวเหมือนเดิม */
  links?: NavbarLink[];
  groups?: NavbarGroup[];
};

function ChevronDown({ open }: { open: boolean }) {
  return (
    <svg
      className={`h-4 w-4 shrink-0 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
      viewBox="0 0 20 20"
      fill="currentColor"
      aria-hidden
    >
      <path
        fillRule="evenodd"
        d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.94a.75.75 0 111.08 1.04l-4.24 4.5a.75.75 0 01-1.08 0l-4.24-4.5a.75.75 0 01.02-1.06z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

function navLinkClass(active: boolean, extra = "") {
  return [
    "block rounded-lg px-3 py-2 text-sm font-medium transition-colors",
    active
      ? "bg-sky-50 text-sky-800"
      : "text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900",
    extra,
  ].join(" ");
}

function NavDropdown({
  group,
  pathname,
  onNavigate,
}: {
  group: NavbarGroup;
  pathname: string;
  onNavigate?: () => void;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const isGroupActive = group.items.some((item) => pathname === item.href);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onEscape);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onEscape);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="menu"
        onClick={() => setOpen((v) => !v)}
        className={[
          "inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
          isGroupActive
            ? "bg-sky-50 text-sky-800 ring-1 ring-sky-200/80"
            : "text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900",
          open ? "bg-neutral-100 text-neutral-900" : "",
        ].join(" ")}
      >
        <span>{group.label}</span>
        <ChevronDown open={open} />
      </button>

      {open ? (
        <div
          role="menu"
          className="absolute left-0 top-[calc(100%+6px)] z-50 min-w-[12.5rem] overflow-hidden rounded-xl border border-neutral-200/90 bg-white py-1.5 shadow-lg shadow-neutral-900/10 ring-1 ring-black/5"
        >
          <p className="px-3 pb-1 pt-0.5 text-[10px] font-semibold uppercase tracking-wider text-neutral-400">
            {group.label}
          </p>
          <ul className="px-1">
            {group.items.map((item) => {
              const active = pathname === item.href;
              return (
                <li key={item.href + item.label}>
                  <Link
                    href={item.href}
                    prefetch={false}
                    role="menuitem"
                    onClick={() => {
                      setOpen(false);
                      onNavigate?.();
                    }}
                    className={navLinkClass(active)}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ) : null}
    </div>
  );
}

function FlatNav({ links, pathname }: { links: NavbarLink[]; pathname: string }) {
  return (
    <ul className="flex w-max items-center gap-1">
      {links.map((item) => {
        const isActive = pathname === item.href;
        return (
          <li key={item.href + item.label}>
            <Link
              href={item.href}
              prefetch={false}
              className={navLinkClass(isActive, "whitespace-nowrap")}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

function GroupedDesktopNav({
  groups,
  pathname,
}: {
  groups: NavbarGroup[];
  pathname: string;
}) {
  return (
    <div className="hidden items-center gap-1 md:flex">
      {groups.map((group) => (
        <NavDropdown key={group.label} group={group} pathname={pathname} />
      ))}
      <Link
        href={profileLink.href}
        prefetch={false}
        className={navLinkClass(pathname === profileLink.href, "whitespace-nowrap")}
      >
        {profileLink.label}
      </Link>
    </div>
  );
}

function MobileNavPanel({
  open,
  groups,
  pathname,
  onClose,
}: {
  open: boolean;
  groups: NavbarGroup[];
  pathname: string;
  onClose: () => void;
}) {
  if (!open) return null;

  return (
    <div className="border-t border-neutral-200 bg-white md:hidden">
      <div className="mx-auto max-h-[min(70vh,28rem)] space-y-4 overflow-y-auto px-4 py-4 sm:px-6">
        {groups.map((group) => (
          <div key={group.label}>
            <p className="mb-1.5 px-1 text-[10px] font-semibold uppercase tracking-wider text-neutral-400">
              {group.label}
            </p>
            <ul className="space-y-0.5">
              {group.items.map((item) => {
                const active = pathname === item.href;
                return (
                  <li key={item.href + item.label}>
                    <Link
                      href={item.href}
                      prefetch={false}
                      onClick={onClose}
                      className={navLinkClass(active)}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
        <div className="border-t border-neutral-100 pt-3">
          <Link
            href={profileLink.href}
            prefetch={false}
            onClick={onClose}
            className={navLinkClass(pathname === profileLink.href)}
          >
            {profileLink.label}
          </Link>
        </div>
      </div>
    </div>
  );
}

export function AppNavbar({
  brand = "Mytask",
  links,
  groups = defaultNavGroups,
}: AppNavbarProps) {
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const useFlat = links != null;

  useEffect(() => {
    const close = () => setMobileOpen(false);
    router.events.on("routeChangeComplete", close);
    return () => router.events.off("routeChangeComplete", close);
  }, [router.events]);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-neutral-200/90 bg-white/95 backdrop-blur-md supports-[backdrop-filter]:bg-white/85">
        <div className="mx-auto flex h-14 w-full items-center gap-3 px-4 sm:px-6 2xl:px-8">
          <Link
            href="/"
            prefetch={false}
            className="shrink-0 text-base font-semibold tracking-tight text-neutral-900 hover:text-neutral-700"
          >
            {brand}
          </Link>

          {useFlat ? (
            <nav className="hidden min-w-0 flex-1 justify-center overflow-x-auto md:flex [&::-webkit-scrollbar]:hidden">
              <FlatNav links={links} pathname={router.pathname} />
            </nav>
          ) : (
            <nav className="hidden min-w-0 flex-1 justify-center md:flex">
              <GroupedDesktopNav groups={groups} pathname={router.pathname} />
            </nav>
          )}

          <div className="ml-auto flex shrink-0 items-center gap-2">
            {!useFlat ? (
              <button
                type="button"
                className="inline-flex items-center justify-center rounded-lg border border-neutral-200 bg-white p-2 text-neutral-700 hover:bg-neutral-50 md:hidden"
                aria-expanded={mobileOpen}
                aria-label={mobileOpen ? "ปิดเมนู" : "เปิดเมนู"}
                onClick={() => setMobileOpen((v) => !v)}
              >
                {mobileOpen ? <CloseIcon /> : <MenuIcon />}
              </button>
            ) : null}
            <NavbarAuth />
          </div>
        </div>

        {!useFlat ? (
          <MobileNavPanel
            open={mobileOpen}
            groups={groups}
            pathname={router.pathname}
            onClose={() => setMobileOpen(false)}
          />
        ) : null}
      </header>
      <IdentityStatusBanner />
    </>
  );
}

function NavbarAuth() {
  const { data: session } = useSession();

  const handleSignIn = () => {
    try {
      void signIn("keycloak", { callbackUrl: "/" });
    } catch (error) {
      console.error("Keycloak sign-in failed:", error);
    }
  };

  const handleSignOut = () => {
    try {
      window.location.href = "/auth/signout";
    } catch (error) {
      console.error("Sign-out failed:", error);
    }
  };

  return (
    <button
      type="button"
      className="whitespace-nowrap rounded-lg border border-neutral-800 bg-neutral-900 px-3 py-1.5 text-sm font-medium text-white shadow-sm transition hover:bg-neutral-800"
      onClick={session ? handleSignOut : handleSignIn}
    >
      {session ? "Sign out" : "Login"}
    </button>
  );
}

export { defaultFlatLinks as defaultLinks };
