# SplitMate

Mobile-first responsive Vietnamese web application for short group trips to log expenses in integer VND, auto-compute net balances, and settle up with minimal transfers.

> **Current Scope (M1 — `US-01`):** Monorepo scaffold (`client/` + `server/`) with standalone `Group` CRUD (`id`, `name`, `inviteCode`, `createdAt`, `updatedAt`) and no authentication yet. See [docs/PRD.md](./docs/PRD.md) and [docs/problem-statement.md](./docs/problem-statement.md) for the full MVP specification.

## Tech Stack

- **Monorepo:** npm workspaces (`client/`, `server/`)
- **Frontend (`client/`):** React, Vite, TypeScript, plain responsive mobile-first CSS
- **Backend (`server/`):** Node.js, Express, TypeScript, Zod
- **Database & ORM:** Prisma ORM with SQLite for local development
- **Testing:** Vitest & Supertest

## Prerequisites

- **Node.js** v20+ (v24 verified)
- **npm** v10+
- **Git**

## Getting Started

1. **Clone the repository:**

   ```bash
   git clone <repository-url>
   cd splitmate
   ```

2. **Create your local `.env` file from `.env.example`:**

   - macOS / Linux / Git Bash:
     ```bash
     cp .env.example .env
     ```
   - Windows PowerShell:
     ```powershell
     Copy-Item .env.example .env
     ```

   > Default values in `.env.example` (`PORT=3001`, `DATABASE_URL="file:./dev.db"`, `CLIENT_ORIGIN="http://localhost:5173"`) work out of the box for local development. Never commit `.env` (it is listed in `.gitignore`).

3. **Install dependencies:**

   ```bash
   npm install
   ```

4. **Generate Prisma Client and apply SQLite migrations:**

   ```bash
   npm exec -w server -- prisma generate
   npm run prisma:migrate -w server
   ```

5. **Start both dev servers:**

   ```bash
   npm run dev
   ```

   - **Frontend:** http://localhost:5173 (proxies `/api` requests to the backend)
   - **Backend API:** http://localhost:3001

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start `server` and `client` dev servers concurrently |
| `npm run lint` | Run ESLint and TypeScript type-checking across both workspaces |
| `npm run build` | Build `server` and `client` for production |
| `npm run test` | Run Vitest + Supertest API tests (`server`) and unit tests (`client`) |
| `npm run dev -w server` / `-w client` | Start only the backend or frontend dev server |
| `npm run prisma:migrate -w server` | Run `prisma migrate dev` in `server/` |
| `npm exec -w server -- prisma generate` | Regenerate Prisma Client |

## API Endpoints Overview (M1 — `Group`)

Base URL: `http://localhost:3001/api` (or `/api` via the Vite dev proxy).

| Method | Path | Description | Success |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/health` | Health check | `200` `{ "status": "ok" }` |
| `GET` | `/api/groups` | List all groups (newest first) | `200` `Group[]` |
| `GET` | `/api/groups/:id` | Get a group by ID | `200` `Group` |
| `POST` | `/api/groups` | Create a group (`{ "name": "..." }`) | `201` `Group` |
| `PUT` | `/api/groups/:id` | Rename a group (`{ "name": "..." }`) | `200` `Group` |
| `DELETE` | `/api/groups/:id` | Delete a group by ID | `200` `{ "message": "..." }` |

### Validation & Error Format

- **`Group` fields:** `id`, `name` (required, trimmed, 1–80 characters), `inviteCode` (unique, auto-generated), `createdAt`, `updatedAt`.
- **Validation / malformed JSON (`400`):** `{ "error": "<Vietnamese message>" }`
- **Not found (`404`):** `{ "error": "Không tìm thấy nhóm" }`
