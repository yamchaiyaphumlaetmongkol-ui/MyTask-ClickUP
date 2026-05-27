import { schedule } from "@netlify/functions";

// เวลาไทย (UTC+7): 05:00 UTC = เที่ยงวัน 12:00 น. | 17:00 UTC = เที่ยงคืน 00:00 น.
const CRON_NOON_AND_MIDNIGHT_BANGKOK_UTC = "0 5,17 * * *";

export const handler = schedule(CRON_NOON_AND_MIDNIGHT_BANGKOK_UTC, async () => {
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
      "Scheduled sync started (background)",
      response.status === 202 ? "202 Accepted" : `status ${response.status}`,
    );
  } catch (error) {
    console.error("Error starting nightly sync:", error);
    return { statusCode: 500 };
  }

  return { statusCode: 200 };
});
