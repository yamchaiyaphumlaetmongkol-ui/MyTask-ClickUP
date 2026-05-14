# SIG Job Report & Task Management

A full-stack application built for managing tasks, tracking team performance, and generating job reports. It features automated background synchronization with ClickUp to consolidate project management data into a single source of truth.

## 🚀 Tech Stack

This project is built using the [T3 Stack](https://create.t3.gg/):

- **Framework:** [Next.js](https://nextjs.org)
- **API Layer:** [tRPC](https://trpc.io) (v11)
- **Database ORM:** [Prisma](https://prisma.io)
- **Styling:** [Tailwind CSS](https://tailwindcss.com)
- **Authentication:** [NextAuth.js](https://next-auth.js.org)
- **API Documentation:** [tRPC UI](https://github.com/aidansunbury/trpc-ui)

## 📋 Prerequisites

Ensure you have the following installed on your machine:
- [Node.js](https://nodejs.org/en/) (v18 or higher)
- [npm](https://www.npmjs.com/) (v10+ recommended)
- [Docker](https://www.docker.com/) & Docker Compose (for the local PostgreSQL database)

## 🛠️ Getting Started

Follow these steps to run the project locally.

### 1. Install Dependencies

```bash
npm install
```

### 2. Set up Environment Variables

Ensure you have a `.env` file in the root directory. It must contain the database connection string and authentication secrets.

By default for local development, the database URL should look like this:
```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/myt3app?schema=public"
```

### 3. Start the Local Database

Spin up the local PostgreSQL database using Docker Compose:

```bash
docker compose up -d
```
*(To stop the database later, you can run `docker compose down`)*

### 4. Initialize the Database

Sync your Prisma schema with the database and generate the TypeScript client:

```bash
npm run db:push
npm run db:generate
```

### 5. Start the Development Server

`npm run dev` starts the Next.js dev server and the ClickUp sync scheduler in one process group (via `concurrently`). The app is at [http://localhost:3000](http://localhost:3000). The scheduler uses the same cron expression as in production intent (see `src/scripts/scheduler.ts`).

To run the scheduler alone (without Next), use:

```bash
npm run scheduler
```

## Netlify production: scheduled sync

Deploys use a **Netlify Scheduled Function** ([`netlify/functions/cron-sync-clickup.mts`](netlify/functions/cron-sync-clickup.mts)) that runs on the schedule in [`netlify.toml`](netlify.toml) (**UTC**). It performs a `GET` to `/api/cron/sync-tasks` with `Authorization: Bearer <CRON_SECRET>`, so the heavy work still runs in the Next.js route (same as manual HTTP cron).

### Environment variables (Netlify UI)

| Variable | Purpose |
|----------|---------|
| `CRON_SECRET` | **Required in production** for `/api/cron/sync-tasks`. The scheduled function sends this as the Bearer token. |
| `URL` | Usually set automatically by Netlify to the primary site URL. Used as the base for the internal cron request. |
| `DEPLOY_PRIME_URL` or `SITE_URL` | Optional overrides if the site should be called at a specific URL instead of `URL`. |
| `DATABASE_URL`, `CLICKUP_API_TOKEN`, `CLICKUP_TEAM_ID` | Required for the Next app when the cron route runs (same as the rest of the app). |
| `CRON_MST_INT_MODE` | Optional: `per-user` (default) or `aggregate` for `MST_INT` logging. |

**Notes**

- Scheduled functions only run on **published** production deploys (not on every Deploy Preview). Test from the Netlify dashboard (Functions → Run now) or invoke locally with Netlify CLI.
- Netlify caps scheduled function duration (about **30 seconds**). The function waits for the HTTP response from `/api/cron/sync-tasks`; if a full sync regularly exceeds that, consider shortening scope, optimizing sync, or moving the job to a long-running worker.

## 🗺️ Important URLs & Tools

When the development server is running, you can access the following helpful development tools:

- **Main Application:** [http://localhost:3000](http://localhost:3000)
- **API Documentation (Swagger UI):** [http://localhost:3000/api/panel](http://localhost:3000/api/panel) — Use this to view, test, and explore all backend tRPC endpoints.
- **Database Studio:** Run `npm run db:studio` in your terminal to open the Prisma UI at [http://localhost:5555](http://localhost:5555). This allows you to easily view, add, and modify database records.

## ⚙️ Core Features
- **Task Dashboard:** View, filter, and manage tasks.
- **Team Management:** Administer users, spaces, and system access.
- **ClickUp Sync:** Automated fetching of tasks from ClickUp workspaces over a configurable rolling timeframe.
- **Reporting & Points:** Analyze team productivity and generate actionable job reports.
