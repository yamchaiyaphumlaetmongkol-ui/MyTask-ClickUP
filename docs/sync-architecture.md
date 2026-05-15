# ClickUp Sync Architecture

This document describes how ClickUp tasks are synchronized into `MST_TASK` and how runs are logged in `MST_INT`.

## Overview

Sync is **scoped from the database first**: only `MST_USER` and `MST_SPACE` rows with `status = Active` define who and which spaces participate.

When **`dateFrom` and `dateTo` are empty**, the sync window is a **rolling lookback of 190 calendar days on due date** (Bangkok calendar semantics in the sync layer) through “now”. When the UI supplies `dateFrom` / `dateTo`, filtering uses those due-date bounds.

## Entry point (manual)

Sync runs only when triggered from the app (or any caller of the same tRPC procedure):

| Entry point | How it calls the shared sync |
|-------------|------------------------------|
| Data Viewer “Load Task” | tRPC `clickup.syncToDb` → `executeClickupSyncToDb(..., { intLogMode: "per-user" })` |

The implementation lives in **`executeClickupSyncToDb`** in [`src/server/lib/clickupTaskDbSync.ts`](../src/server/lib/clickupTaskDbSync.ts).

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
3. **Delete** existing `MST_TASK` rows in the same assignee + space + due-date window before re-pulling (per configured range and filters).
4. **Per configured user**: for each **chunk** of space ids (max 25 `space_ids[]` per request), paginate ClickUp tasks with `assignees[]`, `space_ids[]`, and due-date query params.
5. **Process**: dedupe by task id; enforce due date and space id against MST scope; upsert `MST_TASK` and ensure `MST_SPACE` exists from task payload when needed.
6. **Log**: `MST_INT` with `intLogMode: "per-user"` from the Data Viewer path; structured console log `[ClickUpSync] run complete` with counters.

## Environment

Required for ClickUp sync when using the app: `CLICKUP_API_TOKEN`, `CLICKUP_TEAM_ID`, plus `DATABASE_URL` for Prisma.

## Component

### Library — `src/server/lib/clickupTaskDbSync.ts`

- `fetchClickupTeamTasksJson` — supports chunked `space_ids[]`, optional due-date range.
- `executeClickupSyncToDb` — full sync pipeline and stats.
