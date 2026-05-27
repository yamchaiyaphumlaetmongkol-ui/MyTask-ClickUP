import Head from "next/head";

import { MstUserLinkForm } from "~/components/user-identity";
import { AvatarThumb } from "~/components/ui";
import { api } from "~/utils/api";

export default function ProfilePage() {
  const me = api.userIdentity.getMe.useQuery(undefined, {
    staleTime: 15_000,
  });

  return (
    <>
      <Head>
        <title>ข้อมูลส่วนตัว</title>
      </Head>
      <main className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-sky-50/30 px-4 py-10">
        <div className="mx-auto max-w-xl space-y-6">
          <header className="space-y-1">
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">ข้อมูลส่วนตัว</h1>
            <p className="text-sm text-slate-600">
              จัดการบัญชี
            </p>
          </header>

          <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-sm font-semibold text-slate-800">สถานะปัจจุบัน</h2>
            {me.isLoading && (
              <p className="mt-2 text-sm text-slate-500">กำลังโหลด…</p>
            )}
            {me.isError && (
              <p className="mt-2 text-sm text-red-700" role="alert">
                {me.error.message}
              </p>
            )}
            {me.data && (
              <dl className="mt-3 space-y-2 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-500">ชื่อผู้ใช้</dt>
                  <dd className="flex items-center justify-end gap-2 text-right font-medium text-slate-900">
                    {me.data.mstUserPreview ? (
                      <>
                        <AvatarThumb
                          label={me.data.mstUserPreview.name}
                          imageUrl={me.data.mstUserPreview.profilePictureUrl}
                          sizeClassName="h-9 w-9"
                          textClassName="text-xs font-bold"
                        />
                        <span>
                          {me.data.mstUserPreview.name} ({me.data.mstUserPreview.id})
                        </span>
                      </>
                    ) : (
                      "ยังไม่ผูก"
                    )}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-500">ทีม</dt>
                  <dd className="text-right font-medium text-slate-900">
                    {me.data.mstTeamPreview
                      ? `${me.data.mstTeamPreview.teamName}`
                      : me.data.mstTeamId != null
                        ? String(me.data.mstTeamId)
                        : "—"}
                  </dd>
                </div>
              </dl>
            )}
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-sm font-semibold text-slate-800">
              {me.data?.mstUserId ? "เปลี่ยนผู้ใช้ที่ผูก" : "ผูกกับ MST_USER"}
            </h2>
            <MstUserLinkForm />
          </section>
        </div>
      </main>
    </>
  );
}
