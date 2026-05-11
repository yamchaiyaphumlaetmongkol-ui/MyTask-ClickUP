import Head from "next/head";

import { TeamPointsScreen } from "~/components/team-points";

export default function TeamPointsPage() {
  return (
    <>
      <Head>
        <title>Team points</title>
        <meta name="description" content="Team points by period (mock API)" />
      </Head>
      <main className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-sky-50/30">
        <TeamPointsScreen />
      </main>
    </>
  );
}
