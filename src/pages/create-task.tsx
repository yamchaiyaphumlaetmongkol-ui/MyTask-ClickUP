import Head from "next/head";

import { CreateTaskScreen } from "~/components/create-task/CreateTaskScreen";

export default function CreateTaskPage() {
  return (
    <>
      <Head>
        <title>Create task</title>
        <meta name="description" content="Create ClickUp task then sync to MST tables" />
      </Head>
      <main className="h-[calc(100vh-56px)] overflow-hidden bg-gradient-to-br from-slate-50 via-white to-sky-50/30 flex flex-col">
        <CreateTaskScreen />
      </main>
    </>
  );
}

