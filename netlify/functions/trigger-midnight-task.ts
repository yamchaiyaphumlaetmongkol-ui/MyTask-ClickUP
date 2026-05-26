import { schedule } from "@netlify/functions";

// 19:00 UTC = 02:00 น. เวลาไทย (UTC+7)
const CRON_02AM_BANGKOK_UTC = "0 19 * * *";

export const handler = schedule(CRON_02AM_BANGKOK_UTC, async () => {
  const siteUrl = process.env.URL || process.env.NEXT_PUBLIC_SITE_URL;
  const secret = process.env.CRON_SECRET;

  if (!siteUrl) {
    console.error("Missing site URL environment variable.");
    return { statusCode: 500 };
  }
  if (!secret) {
    console.error("Missing CRON_SECRET.");
    return { statusCode: 500 };
  }

  try {
    const response = await fetch(
      `${siteUrl}/.netlify/functions/nightly-sync-background`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${secret}`,
        },
      },
    );

    if (response.status !== 202 && !response.ok) {
      console.error(
        `Failed to start nightly sync. Status: ${response.status}`,
        await response.text(),
      );
      return { statusCode: response.status };
    }

    console.log(
      "Nightly sync started (background)",
      response.status === 202 ? "202 Accepted" : `status ${response.status}`,
    );
  } catch (error) {
    console.error("Error starting nightly sync:", error);
    return { statusCode: 500 };
  }

  return { statusCode: 200 };
});
