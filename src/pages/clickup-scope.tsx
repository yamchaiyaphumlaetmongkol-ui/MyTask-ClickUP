import Head from "next/head";

import { ClickupUserScopeScreen } from "~/components/clickup-scope";

export default function ClickupScopePage() {
  return (
    <>
      <Head>
        <title>กำหนดขอบเขตผู้ใช้ ClickUp</title>
        <meta
          name="description"
          content="เลือกสมาชิก workspace จาก ClickUp API"
        />
      </Head>
      <main className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-sky-50/30">
        <ClickupUserScopeScreen />
      </main>
    </>
  );
}
