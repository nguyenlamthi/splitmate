# CLAUDE.md — SplitMate Project Context

## 1. Project Summary
**SplitMate** is a mobile-first responsive web app for Vietnamese short group trips (3–6 people, 2–5 days) to log expenses in integer VND (`< 15–20s`), auto-compute net balances and minimum-transfer settlements, and track paid status live (`Expenses - Settlements`).
- **Key adoption rule:** An `Owner` can create a group and add member names in `< 1 min` before friends have accounts; friends sign in via an invite link to claim their member slot.
- **First scaffold entity (`US-01`):** `Group`.
- **Source of truth:** `docs/problem-statement.md` and `docs/PRD.md`.

## 2. Tech Stack
- **Monorepo:** npm workspaces (`client/`, `server/`)
- **Frontend (`client/`):** React + Vite + TypeScript + plain responsive mobile-first CSS
- **Backend (`server/`):** Node.js + Express + TypeScript + Zod
- **ORM & Database:** Prisma ORM — SQLite locally, PostgreSQL (Neon/Supabase) in production (Vercel/Render)
- **Testing & Security:** Vitest (unit), Supertest (API), Playwright (E2E), Semgrep (SAST)

## 3. Folder Structure
**Current repository files (exists now):**
- `README.md` — repository overview
- `CLAUDE.md` — AI agent project context (this file)
- `docs/problem-statement.md` — problem statement and MVP success criteria
- `docs/PRD.md` — full PRD v1.0, MoSCoW scope, data model, and NFRs

**Planned M1 workspace layout (to be created during M1 scaffold; not yet present):**
- `package.json`, `.gitignore`, `.env.example` — root workspace config and env template
- `docs/` — product and technical documentation
- `client/` — React + Vite + TypeScript frontend workspace
- `server/` — Node.js + Express + TypeScript + Prisma backend workspace

## 4. Commands (Planned M1 npm Workspaces)
> **Note:** Root `package.json` and workspaces do not exist yet; run these once M1 scaffold is created.

- **Root:**
  - `npm run dev` — start client and server dev servers
  - `npm run build` — build workspaces
  - `npm run lint` — lint workspaces
  - `npm run test` — run workspace test suites
- **Workspace (`client` / `server`):**
  - `npm run dev -w server` / `npm run dev -w client`
  - `npm run build -w server` / `npm run build -w client`
  - `npm run lint -w server` / `npm run lint -w client`
  - `npm run test -w server` / `npm run test -w client`
  - `npm run prisma:migrate -w server` — runs `prisma migrate dev` in `server/`
  - `npm exec -w server -- prisma generate` — regenerate Prisma Client

## 5. Coding, Domain & API Conventions
- **TypeScript:** `strict: true`; avoid `any`.
- **Validation & API errors:** Validate all server inputs with **Zod**; return HTTP `400` with `{ "error": "<Vietnamese message>" }` on validation failures.
- **Auth & RBAC:** Return `401` for unauthenticated requests; `403` for non-members or when a `Member` attempts `Owner`-only actions or edits/deletes another user's expense.
- **Data integrity:** Forbid deleting a `GroupMember` referenced in any `Expense`, `ExpenseParticipant`, or `Settlement` (HTTP `400` `{ "error": "<Vietnamese>" }`). Wrap multi-table writes in Prisma transactions.
- **Integer VND & Settlement math:**
  - Store and compute amounts as positive integers (`> 0`, VND, no floats). Format UI amounts as `150.000 ₫`.
  - Remainder rule for `A` split among `k` participants sorted deterministically (e.g. by `memberId`): `base = Math.floor(A / k)`, `remainder = A % k`; first `remainder` participants receive `base + 1`, others `base` (sum always equals `A`).
  - Live net balance: `netBalance(m) = TotalPaid(m) - TotalOwed(m) + TotalSettledSent(m) - TotalSettledReceived(m)` (group sum always `0`).
- **Dates, UI & Scope:** Format dates as `dd/mm/yyyy`. Keep UI and errors 100% Vietnamese (no i18n) with plain responsive mobile-first CSS. Respect `docs/PRD.md` Out of Scope (no pool fund, exact/% splits, multi-currency, categories/charts, VietQR, bill uploads, or OAuth/email flows).

## 6. Workflow Rules
- **Plan first:** Always show a short plan and file list before editing or creating files, and wait for user approval.
- **Strict scope:** Only implement what is asked; list extra suggestions separately.
- **Git branching:** Never commit or push directly to `main`; always work on a feature/docs branch and open a PR.
- **Secrets safety:** Never read, print, or commit `.env` or secrets; keep `.env.example` updated instead.
