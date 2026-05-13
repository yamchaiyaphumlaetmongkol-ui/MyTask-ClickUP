import Head from "next/head";
import { useRouter } from "next/router";

import { MstUserLinkForm } from "~/components/user-identity";

export default function LinkIdentityPage() {
  const router = useRouter();

  return (
    <>
      <Head>
        <title>ผูกตัวตนกับ MST_USER</title>
      </Head>
      <main className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-sky-50/30 px-4 py-10">
        <div className="mx-auto max-w-xl space-y-6">
          <header className="space-y-1 text-center">
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              เลือกตัวตนในระบบ
            </h1>
            <p className="text-sm text-slate-600">
              เลือกรายการ MST_USER ที่ตรงกับคุณ (เลือกได้หนึ่งคน) เพื่อให้ Overview และ Team
              points ใช้ค่าเริ่มต้นที่เหมาะสม
            </p>
          </header>
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <MstUserLinkForm
              showSkip
              onLinked={() => void router.replace("/")}
              onSkipped={() => void router.replace("/")}
            />
          </div>
        </div>
      </main>
    </>
  );
}
