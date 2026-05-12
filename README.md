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

Start the Next.js application in development mode:

```bash
npm run dev
```

The application will be available at [http://localhost:3000](http://localhost:3000).
6. Run the Background Scheduler
To start the automated ClickUp synchronization task, open a new terminal and run:
```bash
npm run scheduler
```
This will start the cron job based on the schedule configured in `src/scripts/scheduler.ts`.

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
