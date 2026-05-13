import Head from "next/head";

import { ClickupApiDebugScreen } from "~/components/clickup-api-debug";

export default function ClickupApiDebugPage() {
  return (
    <>
      <Head>
        <title>ClickUp API debug</title>
        <meta
          name="description"
          content="ตรวจ JSON จาก ClickUp เมื่อ load task ตาม MST user/space"
        />
      </Head>
      <main className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-sky-50/30">
        <ClickupApiDebugScreen />
      </main>
    </>
  );
}
