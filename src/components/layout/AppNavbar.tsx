"use client";

import { useRouter } from "next/router";
import { signIn, useSession } from "next-auth/react";
import Link from "next/link";

import { IdentityStatusBanner } from "~/components/user-identity";

export type NavbarLink = {
  label: string;
  href: string;
};

const defaultLinks: NavbarLink[] = [
  { label: "Overview", href: "/" },
  { label: "Create task", href: "/create-task" },
  { label: "Availability", href: "/availability" },
  { label: "Team points", href: "/team-points" },
  { label: "Team setup", href: "/team-setup" },
  { label: "User scope", href: "/clickup-scope" },
  { label: "Space scope", href: "/clickup-spaces" },
  { label: "Data viewer", href: "/data-viewer" },
  { label: "Profile", href: "/profile" },
  // { label: "ClickUp API debug", href: "/clickup-api-debug" },
];

type AppNavbarProps = {
  brand?: string;
  links?: NavbarLink[];
};

export function AppNavbar({
  brand = "Mytask",
  links = defaultLinks,
}: AppNavbarProps) {
  const router = useRouter();

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-neutral-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
        <div className="mx-auto flex h-14 w-full items-center justify-between gap-4 px-4 sm:px-6 2xl:px-8">
          <Link
            href="/"
            prefetch={false}
            className="text-base font-semibold tracking-tight text-neutral-900 hover:text-neutral-700"
          >
            {brand}
          </Link>
          <nav className="flex flex-1 justify-start sm:justify-center overflow-x-auto px-2 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
            <ul className="flex items-center gap-1 w-max">
              {links.map((item) => {
                const isActive = router.pathname === item.href;
                return (
                  <li key={item.href + item.label}>
                    <Link
                      href={item.href}
                      prefetch={false}
                      className={`whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium transition ${
                        isActive
                          ? "bg-blue-50 text-blue-700 font-semibold"
                          : "text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <NavbarAuth />
        </div>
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
      // Local sign-out: ลบ session ของ app แล้วเด้งไปที่หน้า default sign-in
      // ของ NextAuth (`/api/auth/signin`) — ไม่ผ่าน Keycloak end_session
      window.location.href = "/auth/signout";
    } catch (error) {
      console.error("Sign-out failed:", error);
    }
  };

  return (
    <button
      type="button"
      className="whitespace-nowrap border border-neutral-800 bg-neutral-900 px-3 py-1.5 text-sm font-medium text-white hover:bg-neutral-800"
      onClick={session ? handleSignOut : handleSignIn}
    >
      {session ? "Sign out" : "Login with Keycloak"}
    </button>
  );
}
