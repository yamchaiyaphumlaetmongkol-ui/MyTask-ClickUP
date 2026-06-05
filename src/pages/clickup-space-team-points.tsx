import Head from "next/head";

import { ClickupSpaceTeamPointScreen } from "~/components/clickup-space-team-point";

export default function ClickupSpaceTeamPointsPage() {
  return (
    <>
      <Head>
        <title>คะแนน Space × ทีม</title>
        <meta
          name="description"
          content="Actual points by ClickUp space and team per month"
        />
      </Head>
      <main className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-sky-50/30">
        <ClickupSpaceTeamPointScreen />
      </main>
    </>
  );
}
