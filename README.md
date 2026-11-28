# Aetheria: The Unwritten Absolute — Full-Stack Architecture

Multi-folder full-stack workspace separating the React + Vite SPA (`frontend/`), Node.js + Express REST API (`backend/`), and PostgreSQL schema/migrations/seeds (`database/`).

## Directory Structure

- `frontend/` — React 19, Vite, TailwindCSS, Three.js interactive 3D atlas, Light/Dark modes, Webnovel Library, Dedicated Chapter Reader (`/chapters/:id`), Player Progression Terminal (`/progression`), and Author Publishing CMS (`/admin`).
- `backend/` — Node.js + Express REST API (`/api/chapters`, `/api/novel/overview`, `/api/auth`, `/api/progress`, `/api/bookmarks`, `/api/progression`, `/api/chapters/:chapterId/comments`).
- `database/` — PostgreSQL DDL (`migrations/001_init.sql`), Prisma reference schema (`prisma/schema.prisma`), snapshot exporter (`exportSeedSnapshot.js`), migration runner (`migrate.js`), and idempotent 45-chapter / 12-arc seed (`seed.js`).

## Local Setup

1. Install dependencies across workspaces:
   ```bash
   npm run install:all
   ```
2. Configure environment variables:
   - Copy `backend/.env.example` to `backend/.env` and set `DATABASE_URL`, `JWT_SECRET`, `ADMIN_INVITE_CODE`, and `CORS_ORIGIN`.
   - Copy `frontend/.env.example` to `frontend/.env` (leave `VITE_API_BASE_URL` blank locally to use the Vite `/api` proxy).
3. Run PostgreSQL migrations & seed Volume One (45 chapters, 202,191 words, 12 planned arcs):
   ```bash
   npm run db:migrate
   npm run db:seed
   ```
4. Start both servers (in separate terminals):
   ```bash
   npm run dev:backend
   npm run dev:frontend
   ```

## Verification Commands

- Canonical lore + chapter >= 3,000-word validation: `npm run validate`
- Backend API & PostgreSQL (`PGlite`) integration tests: `npm run test:backend`
- Production frontend build: `npm run build:frontend`
