import { type Session } from "next-auth";
import { SessionProvider } from "next-auth/react";
import { type AppType } from "next/app";
import dynamic from "next/dynamic";
import { Geist } from "next/font/google";

import { api } from "~/utils/api";
import {
  AlertProvider,
  PointDisplayProvider,
  TopRightQueryLoadingIndicator,
} from "~/components/ui";
import { IdentityOnboardingGate } from "~/components/user-identity";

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
          <PointDisplayProvider>
            <TopRightQueryLoadingIndicator />
            <IdentityOnboardingGate>
              <AppNavbar />
              <Component {...pageProps} />
            </IdentityOnboardingGate>
          </PointDisplayProvider>
        </AlertProvider>
      </div>
    </SessionProvider>
  );
};

export default api.withTRPC(MyApp);
