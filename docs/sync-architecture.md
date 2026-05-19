# ClickUp Sync Architecture

This document describes how ClickUp tasks are synchronized into `MST_TASK` and how runs are logged in `MST_INT`.

## Overview

Sync is **scoped from the database first**: only `MST_USER` and `MST_SPACE` rows with `status = Active` define who and which spaces participate.

When **`dateFrom` and `dateTo` are empty**, the sync window is a **rolling lookback of 190 calendar days on due date** (Bangkok calendar semantics in the sync layer) through “now”. When the UI supplies `dateFrom` / `dateTo`, filtering uses those due-date bounds.

## Entry point (manual)

Sync runs only when triggered from the app (or any caller of the same tRPC procedure):

| Entry point | How it calls the shared sync |
|-------------|------------------------------|
| Data Viewer “Load Task” | tRPC `clickup.syncToDb` (optional `syncRunId`) → `executeClickupSyncToDb(..., { intLogMode: "per-user", progressRunId })` |
| Data Viewer progress poll | tRPC `clickup.getSyncProgress` → in-memory store in [`clickupSyncProgress.ts`](../src/server/lib/clickupSyncProgress.ts) |

The implementation lives in **`executeClickupSyncToDb`** in [`src/server/lib/clickupTaskDbSync.ts`](../src/server/lib/clickupTaskDbSync.ts).

### DB persist (performance)

Tasks validated per user are saved via **`persistValidatedTasks`**: chunks of `CLICKUP_SYNC_DB_CHUNK_SIZE` (50) per Prisma transaction. Each chunk upserts `MST_TASK` rows, then one `deleteMany` + one `createMany` for `MST_TASK_ASSIGNEE` (batch assignees). Timeout per chunk: 30s.

## Fetch flow (high level)

```mermaid
flowchart LR
  subgraph db [DB scope]
    U[MST_USER Active]
    S[MST_SPACE Active]
  end
  subgraph api [ClickUp GET team task]
    A[assignees user id]
    B["space_ids from MST_SPACE chunks"]
    C[due date window]
  end
  subgraph app [App processing]
    D[Dedupe by task id per user]
    E[Require assignee in payload]
    F[Due date window]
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
3. **Per configured user**: fetch ClickUp tasks until `last_page` (safety cap: `maxPagesPerUser` per space chunk, default 30).
4. **Process**: dedupe by task id; enforce due date and space id against MST scope; upsert `MST_TASK` in DB chunks (50 per transaction, batched assignees).
5. **Orphan delete** (per user, only after upsert succeeds): remove `MST_TASK` in the assignee + space + due-date window whose ids were **not** in this user’s synced set. No global delete before sync — failed runs keep prior DB rows.
6. **Log**: `MST_INT` with `intLogMode: "per-user"`; `[ClickUpSync] run complete` with counters. If pagination is truncated, sync returns `error` (incomplete fetch).

## Environment

Required for ClickUp sync when using the app: `CLICKUP_API_TOKEN`, `CLICKUP_TEAM_ID`, plus `DATABASE_URL` for Prisma.

## Component

### Library — `src/server/lib/clickupTaskDbSync.ts`

- `fetchClickupTeamTasksJson` — supports chunked `space_ids[]`, optional due-date range.
- `fetchAllClickupTasksForUser` — paginate until `last_page` (or empty page).
- `persistValidatedTasks` — chunked DB writes with batched assignee rows.
- `deleteOrphanMstTasksForUser` — per-user cleanup after successful upsert.
- `executeClickupSyncToDb` — full sync pipeline and stats; updates progress when `progressRunId` is set.

### Progress — `src/server/lib/clickupSyncProgress.ts`

In-memory map keyed by `syncRunId` (TTL ~10 min). Phases: `scope`, `delete`, `fetch`, `save`, `done`, `error`. Used by Data Viewer while `syncToDb` runs (client polls every 1s).
