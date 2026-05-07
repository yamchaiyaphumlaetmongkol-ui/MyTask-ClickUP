import Head from "next/head";

import { DataViewerScreen } from "~/components/data-viewer/DataViewerScreen";

export default function DataViewerPage() {
  return (
    <>
      <Head>
        <title>Data viewer</title>
        <meta name="description" content="View rows from MST tables" />
      </Head>
      <main className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-sky-50/30">
        <DataViewerScreen />
      </main>
    </>
  );
}
