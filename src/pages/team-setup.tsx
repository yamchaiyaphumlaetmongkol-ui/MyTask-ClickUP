import Head from "next/head";

import { TeamSetupScreen } from "~/components/team-setup/TeamSetupScreen";

export default function TeamSetupPage() {
  return (
    <>
      <Head>
        <title>Team setup</title>
        <meta
          name="description"
          content="Create team and add users to team in one flow"
        />
      </Head>
      <main className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-sky-50/30">
        <TeamSetupScreen />
      </main>
    </>
  );
}
