/**
 * Background sync — วน sync ทีละ MST_USER (Active) เพื่อไม่เกิน timeout 60s ต่อ request
 * ถูกเรียกจาก trigger-midnight-task (scheduled)
 */
export default async (req: Request) => {
  if (req.method !== "POST") {
    return new Response(JSON.stringify({ message: "Method not allowed" }), {
      status: 405,
      headers: { "Content-Type": "application/json" },
    });
  }

  const secret = process.env.CRON_SECRET;
  const siteUrl = process.env.URL || process.env.NEXT_PUBLIC_SITE_URL;
  const authHeader = req.headers.get("authorization");

  if (!secret || authHeader !== `Bearer ${secret}`) {
    return new Response(JSON.stringify({ message: "Unauthorized" }), {
      status: 401,
      headers: { "Content-Type": "application/json" },
    });
  }

  if (!siteUrl) {
    return new Response(JSON.stringify({ message: "Missing site URL" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }

  const headers = {
    Authorization: `Bearer ${secret}`,
    "Content-Type": "application/json",
  };

  try {
    const listRes = await fetch(`${siteUrl}/api/cron/sync-tasks`, {
      method: "POST",
      headers,
      body: JSON.stringify({ action: "list" }),
    });

    if (!listRes.ok) {
      const text = await listRes.text();
      console.error("nightly-sync list failed", listRes.status, text);
      return new Response(
        JSON.stringify({ success: false, step: "list", status: listRes.status }),
        { status: 502, headers: { "Content-Type": "application/json" } },
      );
    }

    const listJson = (await listRes.json()) as {
      userIds?: string[];
    };
    const userIds = listJson.userIds ?? [];
    const total = userIds.length;

    console.log(`nightly-sync: ${total} active user(s)`);

    const failures: Array<{ userId: string; status: number }> = [];
    let okCount = 0;

    for (let i = 0; i < userIds.length; i += 1) {
      const userId = userIds[i]!;
      const syncRes = await fetch(`${siteUrl}/api/cron/sync-tasks`, {
        method: "POST",
        headers,
        body: JSON.stringify({
          action: "sync",
          userId,
          batchUserIndex: i,
          batchTotalUsers: total,
        }),
      });

      if (!syncRes.ok) {
        const text = await syncRes.text();
        console.error(`nightly-sync user ${userId} failed`, syncRes.status, text);
        failures.push({ userId, status: syncRes.status });
        continue;
      }

      okCount += 1;
      console.log(`nightly-sync user ${userId} ok (${i + 1}/${total})`);
    }

    return new Response(
      JSON.stringify({
        success: failures.length === 0,
        total,
        okCount,
        failures,
      }),
      { status: 200, headers: { "Content-Type": "application/json" } },
    );
  } catch (error) {
    console.error("nightly-sync-background error", error);
    return new Response(JSON.stringify({ success: false, error: "orchestration failed" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
};
