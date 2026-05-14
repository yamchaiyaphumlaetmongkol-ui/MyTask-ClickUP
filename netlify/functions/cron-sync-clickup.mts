/// <reference types="node" />

/**
 * Netlify Scheduled Function: calls the Next.js cron route on the deployed site.
 * Schedule is set in netlify.toml (UTC). Sync work runs in the Next serverless route, not here.
 *
 * Limit: scheduled functions have a ~30s execution cap; the HTTP call waits for the full sync.
 */
export default async (req: Request): Promise<Response> => {
  let next_run: string | undefined;
  try {
    const parsed = (await req.json()) as { next_run?: string };
    next_run = parsed.next_run;
  } catch {
    // ignore empty / non-JSON body
  }
  console.log("[cron-sync-clickup] scheduled invocation, next_run:", next_run);

  const base =
    process.env.URL?.trim() ||
    process.env.DEPLOY_PRIME_URL?.trim() ||
    process.env.SITE_URL?.trim();
  const cronSecret = process.env.CRON_SECRET?.trim();

  if (!base) {
    return new Response(
      JSON.stringify({
        error: "Missing URL: set URL (Netlify default), DEPLOY_PRIME_URL, or SITE_URL",
      }),
      { status: 500, headers: { "content-type": "application/json" } },
    );
  }
  if (!cronSecret) {
    return new Response(
      JSON.stringify({ error: "Missing CRON_SECRET" }),
      { status: 500, headers: { "content-type": "application/json" } },
    );
  }

  const url = `${base.replace(/\/$/, "")}/api/cron/sync-tasks`;
  const res = await fetch(url, {
    method: "GET",
    headers: { Authorization: `Bearer ${cronSecret}` },
  });
  const bodyText = await res.text();

  return new Response(
    JSON.stringify({
      proxiedStatus: res.status,
      proxiedBody: bodyText.slice(0, 4000),
    }),
    {
      status: res.ok ? 200 : res.status,
      headers: { "content-type": "application/json" },
    },
  );
};
