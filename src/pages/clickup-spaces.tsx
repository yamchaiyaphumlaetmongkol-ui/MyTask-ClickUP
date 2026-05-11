import Head from "next/head";

import { ClickupSpaceScopeScreen } from "~/components/clickup-space-scope";

export default function ClickupSpacesPage() {
  return (
    <>
      <Head>
        <title>กำหนด Space ClickUp</title>
        <meta
          name="description"
          content="เลือก Space (Project) จาก ClickUp เพื่อดึงงาน"
        />
      </Head>
      <main className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-sky-50/30">
        <ClickupSpaceScopeScreen />
      </main>
    </>
  );
}
