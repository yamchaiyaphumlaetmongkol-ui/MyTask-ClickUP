import { type Session } from "next-auth";
import { SessionProvider } from "next-auth/react";
import { type AppType } from "next/app";
import dynamic from "next/dynamic";
import { Geist } from "next/font/google";

import { api } from "~/utils/api";
import { AlertProvider } from "~/components/ui";

import "~/styles/globals.css";

const geist = Geist({
  subsets: ["latin"],
});

const AppNavbar = dynamic(
  () => import("~/components/layout/AppNavbar").then((m) => m.AppNavbar),
  { ssr: false },
);

const MyApp: AppType<{ session: Session | null }> = ({
  Component,
  pageProps: { session, ...pageProps },
}) => {
  return (
    <SessionProvider session={session}>
      <div className={geist.className}>
        <AlertProvider>
          <AppNavbar />
          <Component {...pageProps} />
        </AlertProvider>
      </div>
    </SessionProvider>
  );
};

export default api.withTRPC(MyApp);
