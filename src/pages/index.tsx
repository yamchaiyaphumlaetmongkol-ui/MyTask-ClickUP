import Head from "next/head";
import { PersonTaskOverviewScreen } from "~/components/task-overview";

export default function Home() {
  return (
    <>
      <Head>
        <title>Task overview</title>
        <meta name="description" content="Task overview by person/month/space" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <main className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-sky-50/30">
        <PersonTaskOverviewScreen />
      </main>
    </>
  );
}
