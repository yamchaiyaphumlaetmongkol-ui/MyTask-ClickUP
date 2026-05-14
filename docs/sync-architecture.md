# ClickUp Sync Architecture

This document describes how ClickUp tasks are synchronized into `MST_TASK` and how runs are logged in `MST_INT`.

## Overview

Sync is **scoped from the database first**: only `MST_USER` and `MST_SPACE` rows with `status = Active` define who and which spaces participate.

The time window defaults to a **rolling 60-day range on task start date** when `dateFrom` / `dateTo` are empty. Custom UI dates filter the same **start date** field (API + DB delete + client safeguard).

## Shared implementation

All of the following call the same function: **`executeClickupSyncToDb`** in [`src/server/lib/clickupTaskDbSync.ts`](src/server/lib/clickupTaskDbSync.ts).

| Entry point | How it calls the shared sync |
|-------------|------------------------------|
| Data Viewer “Load Task” | tRPC `clickup.syncToDb` → `executeClickupSyncToDb(..., { intLogMode: "per-user" })` |
| Local cron script | [`ClickupSyncService.runFullSync`](src/server/services/clickup-sync.service.ts) via `src/scripts/scheduler.ts` |
| HTTP cron / Netlify schedule | [`ClickupSyncService.runFullSync`](src/server/services/clickup-sync.service.ts) via `GET /api/cron/sync-tasks` (Bearer `CRON_SECRET`) or [`cron-sync-clickup.mts`](../netlify/functions/cron-sync-clickup.mts) calling that route |

### Cron `MST_INT` mode

- Default: **`per-user`** (one `MST_INT` row per synced user, same as Data Viewer).
- Optional: set **`CRON_MST_INT_MODE=aggregate`** in `.env` for a single summary `MST_INT` row per cron run.

## Fetch flow (high level)

```mermaid
flowchart LR
  subgraph db [DB scope]
    U[MST_USER Active]
    S[MST_SPACE Active]
  end
  subgraph api [ClickUp GET team task]
    A[assignees user id]
    B["space_ids repeated from MST_SPACE chunks of 25"]
    C[start_date_gt / start_date_lt]
  end
  subgraph app [App processing]
    D[Dedupe by task id per user]
    E[Require assignee in payload]
    F[Start date window]
    G[Space id in MST_SPACE set]
    H[Upsert MST_TASK]
    I[Insert MST_INT]
  end
  U --> A
  S --> B
  db --> api
  api --> app
```

1. **Load scope** from `MST_USER` / `MST_SPACE` (Active). Logged at run start (`[ClickUpSync] MST scope loaded`).
2. **Intersect** with ClickUp team members and team spaces (for master upserts and display names).
3. **Delete** existing `MST_TASK` rows in the same assignee + space + start-date window before re-pulling.
4. **Per configured user**: for each **chunk** of space ids (max 25 `space_ids[]` per request to limit URL size), paginate ClickUp tasks with `assignees[]`, `space_ids[]`, and start-date query params.
5. **Process**: dedupe by task id; drop rows without `u.id` in `assignees`; enforce start date and space id against MST scope; upsert `MST_TASK` and ensure `MST_SPACE` exists from task payload when needed.
6. **Log**: `MST_INT` per user or aggregate; structured console log `[ClickUpSync] run complete` with counters (`rawFromApi`, `dedupeDropped`, `dueDateFiltered`, `spaceFiltered`, `assigneeMismatchFiltered`, `finalUpserts`, `mstIntRowsCreated`, `deletedTasks`, `syncRunId`).

## Components

### 1. Library — `src/server/lib/clickupTaskDbSync.ts`

- `fetchClickupTeamTasksJson` — supports `spaceIds[]` (multi-space) or single `spaceId`, plus optional **due date** / start date query params (sync uses **due date** for range + delete).
- `executeClickupSyncToDb` — full sync pipeline and stats.

### 2. Scheduler — `src/scripts/scheduler.ts`

- Invokes `ClickupSyncService.runFullSync()` on a cron schedule.

### 3. HTTP Cron — `src/app/api/cron/sync-tasks/route.ts`

- Same service; in **production**, `CRON_SECRET` must be set or the route returns `503` (cron disabled).
- Requests must send `Authorization: Bearer <CRON_SECRET>` when `CRON_SECRET` is configured.

### 4. Netlify scheduled trigger — `netlify/functions/cron-sync-clickup.mts`

- Runs on the cron schedule in [`netlify.toml`](../netlify.toml) (expressions are **UTC**).
- Calls `GET {URL}/api/cron/sync-tasks` with the Bearer token so sync executes in the Next.js runtime (not inside the small function bundle).

## Environment

Required for ClickUp: `CLICKUP_API_TOKEN`, `CLICKUP_TEAM_ID`.

**Production:** set **`CRON_SECRET`** (required for the cron route to accept traffic). Optional: `CRON_MST_INT_MODE` (`per-user` | `aggregate`).

**Netlify (scheduled function):** the function uses **`CRON_SECRET`**, and **`URL`** (auto-set on Netlify) or **`DEPLOY_PRIME_URL`** / **`SITE_URL`** as the site base URL. The Next app still needs `DATABASE_URL` and ClickUp variables when the route runs.

### Cron time (UTC vs Asia/Bangkok)

Local [`src/scripts/scheduler.ts`](src/scripts/scheduler.ts) uses `Asia/Bangkok`. The Netlify schedule in `netlify.toml` is **UTC**: `0 17 * * *` is 17:00 UTC, which is **00:00 in Bangkok** (UTC+7) on the same local calendar transition.

## Running the scheduler

**Local development** (Next + cron in one terminal):

```bash
npm run dev
```

**Local — scheduler only:**

```bash
npm run scheduler
```

**Production (Netlify):** rely on the scheduled function + `/api/cron/sync-tasks`, or call that URL from any external cron with the same Bearer secret.
