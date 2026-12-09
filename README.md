<div align="center">

<img src="images/aetheria-webnovel-cover.jpg" alt="Aetheria: The Unwritten Absolute — Cover Artwork" width="240" />

# AETHERIA — *OneWar Universe & The Unwritten Absolute*

**A dark-fantasy, military runepunk webnovel platform, interactive 3D worldbuilding archive, and full-stack reader synchronization engine.**

[![Live Interactive 3D README](https://img.shields.io/badge/Interactive_3D_Docs-%2Freadme-d4af37?style=for-the-badge&logo=three.js&logoColor=08090c)](https://aetheria-xi-plum.vercel.app/readme)
[![Live Platform](https://img.shields.io/badge/Live_Archive-aetheria--xi--plum.vercel.app-10b981?style=for-the-badge&logo=vercel&logoColor=white)](https://aetheria-xi-plum.vercel.app/)
[![Published Chapters](https://img.shields.io/badge/Chapters-110_Published_(458,788_Words)-b45309?style=for-the-badge)](https://aetheria-xi-plum.vercel.app/chapters)
[![Indexed Arsenal](https://img.shields.io/badge/Reliquary-535_Weapons_%26_Relics-7f1d1d?style=for-the-badge)](https://aetheria-xi-plum.vercel.app/reliquary)

> **GitHub Renderer Notice:** GitHub strips arbitrary WebGL canvases and client-side JavaScript inside Markdown files. For the interactive **Three.js 3D Planet Hero, searchable feature explorer, live entity counters, and tabbed architecture viewer**, open the built-in portal at [`/readme`](https://aetheria-xi-plum.vercel.app/readme) (or locally at `http://localhost:5173/readme`).

</div>

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Explore Aetheria — Canonical World Scale](#2-explore-aetheria--canonical-world-scale)
3. [Artwork Showcase & Website Sections](#3-artwork-showcase--website-sections)
4. [Technology Stack](#4-technology-stack)
5. [Project Architecture](#5-project-architecture)
6. [Data Synchronization & Database Schema](#6-data-synchronization--database-schema)
7. [Installation & Getting Started](#7-installation--getting-started)
8. [User Guide](#8-user-guide)
9. [Developer Guide & Maintenance Workflows](#9-developer-guide--maintenance-workflows)
10. [Project Roadmap (Verified Status)](#10-project-roadmap-verified-status)
11. [FAQ & Troubleshooting](#11-faq--troubleshooting)
12. [Project Identity](#12-project-identity)

---

## 1. Project Overview

**WarGame / Aetheria** unites a multi-arc dark-fantasy, military runepunk webnovel (*Volume One: The Unwritten Absolute*) with an interconnected digital world encyclopedia. Rather than storing lore inside isolated static wiki pages, every continent, kingdom, sovereign, weapon, rune, war, historical era, and novel chapter shares deterministic canonical IDs across the frontend knowledge graph and backend PostgreSQL database.

### Core Capabilities

- **3D Geopolitical Exploration:** Interactive Three.js planetary globe displaying 7 continents, 52 sovereign kingdom territories, capitals, and border polygons with automatic performance downgrades on constrained hardware.
- **Interconnected World Archives:** Every kingdom profile connects directly to its ruling monarch, imperial allegiance, national armory, war frontlines, artifacts, and chapter citations.
- **Grand Reliquary (Weapons & Artifacts):** Filterable armory of **535 artifacts** across **8 canonical tiers** and **16 historic armories**, supporting side-by-side comparison and custody timelines.
- **Synchronized Webnovel Platform:** **110 published chapters** (**458,788 words**) inside a **12-arc / 1,020-chapter** master plan, featuring inline lore links, customizable typography, bookmarks, reading streaks, exact scroll-position restoration across sessions, and an authenticated Author CMS (`/admin`).
- **Dual-Mode Persistence:** Runs locally out of the box with zero external PostgreSQL setup via embedded **PGlite** (`pglite://database/local_pglite`) or connects seamlessly to hosted PostgreSQL via `DATABASE_URL`.

---

## 2. Explore Aetheria — Canonical World Scale

Every statistic below is verified directly against the canonical datasets in `frontend/src/data/` using `npm run validate`:

| Canonical Domain | Verified Count | Scope & Key Entities |
| :--- | :---: | :--- |
| **Continents** | `7` | `Zarathune`, `Frosthollow`, `Thornwyld`, `Vulkrath`, `Aetherion`, `Noxmourn`, `Astraveth` |
| **Empires** | `7` | Continental hegemonic blocs uniting the planetary order |
| **Sovereign Kingdoms** | `52` | Complete profiles covering rulers, capitals, population estimates, armies, and treasuries |
| **Indexed Individuals** | `137` | `52` regional/sovereign leaders + `85` hidden-existence entities (Saints, Demigods, Gods, and Aetherion-Zero) |
| **Weapons & Artifacts** | `535` | Spanning `Mortal (106)` -> `Primordial-Absolute (23)` across `16` armories (`195` chapter links) |
| **Wars & Frontlines** | `19` / `7` | Multi-era conflict archives + `7` active siege, land, aerial, naval, and covert frontlines |
| **Elemental Runes** | `6` | `ᚦ Ignis-Vulkan`, `ᛁ Cryo-Glacius`, `ᚫ Zephyr-Aero`, `ᛏ Terra-Geo`, `ᛋ Lux-Sol`, `ᛚ Umbra-Void` |
| **Historical Eras** | `4` | Era I (`10,000–4,000 BCE`), Era II (`4,000–500 BCE`), Era III (`500 BCE–1492 AE`), Era IV (`Post-1492 AE` Future) |
| **Webnovel Volume One** | `110` / `1,020` | `458,788` published words across Arcs I–II (within 12 planned arcs) |
| **Player Ranks** | `16` | Canonical 0–999 power & progression ladder (`CANONICAL_PLAYER_RANKS`) |

---

## 3. Artwork Showcase & Website Sections

### Actual Project Assets Showcase

<table>
  <tr>
    <td align="center" width="33%">
      <img src="images/characters/full-body/protagonist/aetherion-zero-full-body.jpg" alt="Aetherion-Zero Full Body" width="210" /><br/>
      <b>Aetherion-Zero</b><br/>
      <sub>Protagonist Portrait (<code>aetherion-zero</code>)</sub>
    </td>
    <td align="center" width="33%">
      <img src="images/characters/full-body/monarchs/valerius-caesar-full-body.jpg" alt="Emperor Valerius Caesar" width="210" /><br/>
      <b>Emperor Valerius Caesar</b><br/>
      <sub>Monarch Portrait (<code>valerius-caesar</code>)</sub>
    </td>
    <td align="center" width="33%">
      <img src="images/characters/full-body/monarchs/seraphina-lightbringer-full-body.jpg" alt="Grand Duchess Seraphina Lightbringer" width="210" /><br/>
      <b>Seraphina Lightbringer</b><br/>
      <sub>Monarch Portrait (<code>seraphina-lightbringer</code>)</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="33%">
      <img src="images/reliquary/primordial-relics/art-prim-ch1-zero-tablet-the-subterranean-zero-tablet-of-halo.jpg" alt="The Subterranean Zero-Tablet of Halo" width="210" /><br/>
      <b>Subterranean Zero-Tablet</b><br/>
      <sub>Primordial Relic (<code>art-prim-ch1-zero-tablet</code>)</sub>
    </td>
    <td align="center" width="33%">
      <img src="images/reliquary/primordial-relics/art-ldr-hid-3-the-great-ring-of-genesis.jpg" alt="The Great Ring of Genesis" width="210" /><br/>
      <b>Great Ring of Genesis</b><br/>
      <sub>Primordial Relic (<code>art-ldr-hid-3</code>)</sub>
    </td>
    <td align="center" width="33%">
      <img src="images/reliquary/runepunk-instruments/art-enh-zero-compass-halo-survey-mana-caliper-brass-compass.jpg" alt="Halo Survey Mana-Caliper Brass Compass" width="210" /><br/>
      <b>Mana-Caliper Brass Compass</b><br/>
      <sub>Runepunk Instrument (<code>art-enh-zero-compass</code>)</sub>
    </td>
  </tr>
</table>

### Complete Website Routes (`frontend/src/App.jsx`)

| Route | Page Component | Purpose & Implemented Functionality |
| :--- | :--- | :--- |
| `/` | `HomePage` | Obsidian-and-gold portal hero (`HeroCanvas`), live metrics, **Continue Reading** banner, and quick archive navigation |
| `/world` | `WorldPage` | 3D planetary globe (`WorldGlobeCanvas` / `WorldMapCanvas`) with 7 continents, 52 kingdom polygons, borders, and labels |
| `/kingdoms`, `/kingdoms/:id` | `KingdomsPage`, `KingdomDetailsPage` | Searchable directory and detailed dossiers for all 52 sovereign kingdoms |
| `/empires`, `/empires/:id` | `EmpiresPage`, `EmpireDetailsPage` | Continental imperial blocs, vassal kingdoms, treaties, and military doctrines |
| `/supremes`, `/supremes/:id` | `SupremesPage`, `SupremeDetailsPage` | 137 character dossiers across Mortal–Primordial tiers with spoiler decryption & artwork slots |
| `/reliquary`, `/reliquary/:id` | `ReliquaryPage`, `ArtifactDetailsPage` | **Weapons & Artifacts** archive (`535` items, `16` armories, 3-item comparison drawer, lightbox viewer) |
| `/wars`, `/wars/:id` | `WarsPage`, `WarDetailsPage` | Interactive geopolitical War Radar (`WarRadarMap`) across 5 warfare domains + expandable campaign dossiers |
| `/timeline` | `TimelinePage` | Chronological 4-era timeline spanning `10,000 BCE` through `Post-1492 AE` |
| `/runes` | `RunesPage` | Interactive Three.js Rune Circle (`RuneCircleCanvas`) & 6 canonical rune mechanics |
| `/progression` | `ProgressionPage` | 16 player ranks along the `0–999` canonical ascension scale |
| `/chapters`, `/chapters/:id` | `ChaptersPage`, `ChapterReaderPage` | Volume One library & reader with exact scroll/paragraph sync, inline lore cards, typography controls & comments |
| `/auth`, `/dashboard` | `AuthPage`, `DashboardPage` | Registration, JWT login, email verification, password reset, session revocation, library bookmarks & JSON export |
| `/admin` | `AdminChaptersPage` | Protected Author CMS for drafting, editing, and publishing chapters |
| `/readme`, `/docs` | `ReadmePage` | Interactive 3D README, live search, feature explorer, architecture tabs & troubleshooting guide |

---

## 4. Technology Stack

| Layer | Technologies & Exact Versions (`package.json`) | Purpose in Aetheria |
| :--- | :--- | :--- |
| **Frontend SPA** | `react` (`^19.0.0`), `react-dom` (`^19.0.0`), `react-router-dom` (`^7.18.4`), `tailwindcss` (`^3.4.17`), `lucide-react` (`^0.475.0`), `clsx` (`^2.1.1`), `tailwind-merge` (`^3.0.1`), `howler` (`^2.2.4`) | Lazy-split React 19 UI, 22 page routes, obsidian/gold design system, optional UI audio feedback |
| **3D & Motion** | `three` (`^0.173.0`), `@react-three/fiber` (`^9.8.2`), `@react-three/drei` (`^10.7.9`), `framer-motion` (`^12.4.7`), `gsap` (`^3.12.7`), `@gsap/react` (`^2.1.1`) | Planetary globe, 3D README sphere, Rune Circle, Gallery, scroll reveals, and accordion transitions |
| **Backend API** | `express` (`^4.21.2`), `zod` (`^3.24.2`), `bcryptjs` (`^2.4.3`), `jsonwebtoken` (`^9.0.2`), `cookie-parser` (`^1.4.7`), `cors` (`^2.8.5`), `helmet` (`^8.0.0`), `express-rate-limit` (`^7.5.0`), `dotenv` (`^16.4.7`) | REST API (`5mb` JSON body limit), JWT + HTTP-only cookies, salted hashing, Zod validation, and `/api/auth` rate limiting (`60` req / 15m) |
| **Database** | `pg` (`^8.13.1`), `@electric-sql/pglite` (`^0.2.17`), SQL Migrations (`001`–`003`), Prisma Schema (`database/prisma/schema.prisma`) | Dual hosted PostgreSQL or zero-install embedded local PGlite storage with idempotent migrations & seeds |
| **Build & Assets** | `vite` (`^8.3.5`), `@vitejs/plugin-react` (`^6.1.2`), `autoprefixer` (`^10.4.20`), `postcss` (`^8.5.2`), `@google/genai` (`^3.7.0`, root `devDependencies`) | Dev proxy (`/api`), custom `aetheriaRootImagesPlugin` serving & bundling `images/` into `dist/images/`, Gemini artwork script |
| **Deployment & Mobile** | Vercel (`vercel.json`), PWA (`sw.js`, `manifest.webmanifest`), Android Kotlin WebView (`android/Aetheria-live-release.apk`) | Production SPA hosting on Vercel + standalone Android wrapper pointing to the live deployment |

---

## 5. Project Architecture

```mermaid
flowchart TD
    User["Reader / Mobile APK / Browser"] --> SPA["React 19 + Vite SPA (frontend/)"]
    SPA --> Three["Three.js / R3F 3D Canvas (PerformanceContext Adaptive DPR)"]
    SPA --> LocalCanon["Canonical Lore Modules (frontend/src/data/)"]
    SPA -->|"REST /api/* (JWT + Cookie)"| API["Express 4 API Server (backend/src/app.js)"]

    API --> Security["Helmet + CORS + RateLimit (60/15m on /api/auth) + Zod"]
    API --> Routes["Routes: auth, account, chapters, artifacts, progression, readerSync, comments"]
    Routes --> DBClient["Unified DB Adapter (backend/src/db/)"]

    DBClient -->|"DATABASE_URL=pglite://..."| PGlite["Embedded PGlite (database/local_pglite)"]
    DBClient -->|"DATABASE_URL=postgresql://..."| Postgres["PostgreSQL (Migrations 001-003)"]

    Media["images/ + scripts/"] -->|"build:manifest / vite.config.js"| Dist["frontend/dist/images/ (No Raw JSON Exposed)"]
    SPA --> Dist
```

### Repository Structure

```text
WarGame/
├── frontend/                  # React 19 + Vite + Tailwind + Three.js web application
│   ├── src/
│   │   ├── components/3d/     # WorldGlobeCanvas, WorldMapCanvas, RuneCircleCanvas, ReadmeHero3DCanvas, HeroCanvas
│   │   ├── components/ui/     # Navigation, Footer, CharacterVisual, ErrorBoundary, LoreTooltip
│   │   ├── context/           # AuthContext, PerformanceContext, ThemeContext, AudioContext, LoreContext
│   │   ├── data/              # Authoritative canon modules + novel chapters + generated slim manifests
│   │   ├── pages/             # 22 lazy-loaded pages including World, Reliquary, Wars, Dashboard & ReadmePage
│   │   ├── services/          # API client (src/services/api.js)
│   │   └── utils/             # validateWorldData.js, worldGraph.js
│   └── vite.config.js         # Serves root images/ in dev & copies clean image assets into dist/images/
├── backend/                   # Express 4 REST API server & integration tests
│   ├── src/routes/            # auth, account, chapters, artifacts, progression, readerSync, comments
│   ├── src/middleware/        # JWT / session verification & role guards
│   └── tests/api.test.js      # Node built-in test suite running against embedded PGlite
├── database/                  # SQL migrations (001–003), Prisma reference schema & seed scripts
│   ├── migrations/            # 001_init.sql, 002_reliquary_and_canon.sql, 003_auth_and_dashboard.sql
│   └── seeds/                 # volume_one_seed.json & reliquary_seed.json
├── images/                    # Canonical character portraits/icons, reliquary artwork & cover files
├── scripts/                   # Manifest builders & optional Gemini image batch generator
├── android/                   # Android Studio Kotlin WebView wrapper + release APK
├── package.json               # Root orchestration scripts (install:all, validate, test, db:migrate, db:seed)
└── vercel.json                # Vite build config, assetlinks.json header & SPA fallback rewrite
```

---

## 6. Data Synchronization & Database Schema

Canonical lore originates cleanly in version-controlled JavaScript datasets (`frontend/src/data/`), which seed PostgreSQL/PGlite (`database/seeds/`) and power cross-entity resolution (`worldGraph.js`) so that **no chapter, war, character, or relic can drift out of sync**.

```mermaid
erDiagram
    users ||--o{ user_sessions : owns
    users ||--o{ auth_tokens : receives
    users ||--o| reading_stats : tracks
    users ||--o| reading_preferences : configures
    users ||--o{ reading_progress : records
    users ||--o{ reading_history : logs
    users ||--o{ bookmarks : saves
    users ||--o{ personal_library_items : curates
    users ||--o{ user_achievements : unlocks
    users ||--o{ user_notifications : receives
    users ||--o{ chapter_comments : writes

    arcs ||--o{ chapters : groups
    chapters ||--o{ reading_progress : synced_at
    chapters ||--o{ bookmarks : bookmarked_on
    chapters ||--o{ chapter_comments : hosts
    chapters ||--o{ chapter_artifacts : references
    artifacts ||--o{ chapter_artifacts : featured_in
```

---

## 7. Installation & Getting Started

### Prerequisites

- **Node.js 18+** (recommended Node 20 LTS; required for `--test` and PGlite)
- **npm 9+**
- Optional: External PostgreSQL instance (only if switching away from built-in embedded PGlite)

### Step 1: Clone & Install Workspace Dependencies

```bash
git clone https://github.com/darshilvrana/Aetheria.git
cd Aetheria
npm run install:all
```

*(Installs dependencies across `frontend/`, `backend/`, and `database/` in one command.)*

### Step 2: Configure Safe Environment Files

Create `backend/.env` (never commit secrets — see `backend/.env.example`):

```env
# Server
PORT=5000
NODE_ENV=development

# Option A (Zero-install local embedded Postgres):
DATABASE_URL=pglite://database/local_pglite
# Option B (Hosted PostgreSQL):
# DATABASE_URL=postgresql://postgres:your-password@localhost:5432/aetheria

# Auth Security
JWT_SECRET=replace-with-a-long-random-secret-key-min-32-chars
JWT_EXPIRES_IN=7d

# Optional Admin Invite Code
ADMIN_INVITE_CODE=replace-with-admin-invite-code

# Allowed CORS Frontend Origins
FRONTEND_URL=http://localhost:3000,http://localhost:5173
```

Create `frontend/.env` (see `frontend/.env.example`):

```env
# Leave blank locally so Vite proxies /api requests to localhost:5000
VITE_API_BASE_URL=
```

### Step 3: Migrate, Seed & Start Development Servers

```bash
# Run migrations (001-003) and populate chapters + 535 artifacts
npm run db:migrate
npm run db:seed

# Terminal 1: Start Express API on port 5000
npm run dev:backend

# Terminal 2: Start Vite frontend dev server on port 5173
npm run dev:frontend
```

### Step 4: Build for Production

```bash
npm run build:frontend
```

Production bundles are emitted to `frontend/dist/`, including automatically copied artwork inside `frontend/dist/images/`.

---

## 8. User Guide

- **Explore the Planet (`/world`) & Frontlines (`/wars`):** Drag to rotate the 3D globe, toggle borders/labels/terrain quality, select any of the 7 continents or 52 kingdoms, or open `/wars` to inspect active Siege, Land, Aerial, Naval, and Covert campaigns.
- **Inspect Characters (`/supremes`) & Arsenal (`/reliquary`):** Filter the 137 individuals by kingdom, tier, or existence status, or compare up to 3 weapons/artifacts side by side in the Grand Reliquary.
- **Read & Sync Progress (`/chapters` -> `/dashboard`):** Sign up at `/auth`, customize font family, size, alignment, and dark/paper themes while reading, and pick up your exact saved scroll position via **Continue Reading** on the homepage or personal dashboard.
- **Export Your Reader Data:** Authenticated readers can manage active login sessions, unlock milestone titles, bookmark lore entries, and download personal reading data JSON from `/dashboard`.

---

## 9. Developer Guide & Maintenance Workflows

### Available Root NPM Scripts (`package.json`)

| Script | Underlying Command | Purpose |
| :--- | :--- | :--- |
| `npm run validate` | `node frontend/src/utils/validateWorldData.js` | Verifies universe consistency (chronology, character ages, 52 kingdoms, 535 artifacts, 110 chapters, and manifests) |
| `npm run test:backend` | `npm --prefix backend test` | Runs `node --test tests/api.test.js` covering auth, sessions, reading sync, bookmarks, and library APIs |
| `npm test` | `validate` + `test:backend` | Full lore validation + backend integration suite |
| `npm run db:export-seed` | `npm --prefix database run export-seed` | Exports updated canonical JSON snapshots to `database/seeds/` |
| `npm run build:manifest` | `node scripts/buildCharacterManifest.mjs` | Regenerates `images/characters/character_manifest.json` & slim frontend `characterMedia.js` |
| `npm run build:reliquary-manifest` | `node scripts/buildReliquaryManifest.mjs` | Regenerates `images/reliquary/reliquary_manifest.json` & slim frontend `reliquaryMedia.js` |
| `npm run generate:artwork` | `node scripts/generateAllArtwork.mjs` | Automated batch generator via `@google/genai` (requires billing-enabled Tier-1 `GEMINI_API_KEY`) |

### Adding New Artwork Without Breaking Builds

1. Place generated portrait/icon assets inside `images/characters/icons/<category>/` and `images/characters/full-body/<category>/` using the character's exact canonical ID (`<id>-icon.jpg`, `<id>-full-body.jpg`), or reliquary artwork inside `images/reliquary/`.
2. Run `npm run build:manifest` and/or `npm run build:reliquary-manifest`.
3. Run `npm run validate` to ensure no orphaned or mismatched IDs exist.
4. `frontend/vite.config.js` automatically serves `images/` during `vite dev` and copies only safe image files (filtering out `.json` prompt/status logs) into `frontend/dist/images/` on build.

---

## 10. Project Roadmap (Verified Status)

| Implemented (Complete) | In Progress / Partial Media | Planned (Canon Roadmap) |
| :--- | :--- | :--- |
| Full React 19 + Three.js + Tailwind SPA (22 routes including `/readme`) | **Character Artwork:** `3/137` icons and `4/137` full-body portraits completed (`aetherion-zero`, `valerius-caesar`, `seraphina-lightbringer`, `zenith-sovereign` body only); remaining slots clearly show *Pending* indicators | **Volume One Chapters 111–1,020:** Arcs III through XII outlined in `frontend/src/data/novel/roadmap.js` |
| Express + PostgreSQL / PGlite backend, JWT sessions, Reading Sync & Author CMS | **Reliquary Artwork:** `10/535` items + thumbnails completed (`#1–#10`); prompts ready in `images/reliquary/GOOGLE_FLOW_PROMPTS.md` | **Reserved Historical Slots:** `300` unrecorded legendary history slots reserved for future serialization |
| Complete data archives (`7` continents, `52` kingdoms, `137` characters, `535` artifacts, `19` wars, `110` chapters) | **Batch Image Generation:** Automated script requires a billing-enabled Tier-1 Gemini API key (free tier sets `limit: 0` on image models) | **Era IV Conflict Outcomes:** Post-1492 AE prophetic war resolutions tied to later novel arcs |
| Vercel deployment config, PWA assets & signed Android live WebView APK (`android/Aetheria-live-release.apk`) | — | — |

---

## 11. FAQ & Troubleshooting

<details>
<summary><b>Do I need to install PostgreSQL manually for local development?</b></summary>
<br/>
No. Set <code>DATABASE_URL=pglite://database/local_pglite</code> (the default in <code>backend/.env.example</code>) and run <code>npm run db:migrate && npm run db:seed</code>. PGlite stores PostgreSQL data locally inside <code>database/local_pglite</code> with zero daemon setup.
</details>

<details>
<summary><b>Why do most character dossiers and Reliquary cards say "Artwork Pending"?</b></summary>
<br/>
Instead of duplicating generic stock images across unrelated entries, the platform enforces 1-to-1 ID mapping in <code>characterMedia.js</code> and <code>reliquaryMedia.js</code>. Only verified assets on disk are marked generated; ungenerated entries display honest pending states until added and registered via manifest scripts.
</details>

<details>
<summary><b>Why did local API calls return CORS errors or 401 Unauthorized?</b></summary>
<br/>
Ensure <code>FRONTEND_URL</code> inside <code>backend/.env</code> includes your exact dev origin (e.g., <code>http://localhost:5173</code>) and keep <code>VITE_API_BASE_URL</code> empty in <code>frontend/.env</code> so Vite handles <code>/api</code> proxying cleanly.
</details>

<details>
<summary><b>If I push new chapters, lore, or images to GitHub/Vercel, do I need to rebuild the Android APK?</b></summary>
<br/>
No. The Android wrapper loads the live hosted Vercel deployment inside a native WebView shell, so frontend and backend updates appear without regenerating the APK unless native Android permissions or package settings change.
</details>

<details>
<summary><b>How does the 3D UI handle low-end GPUs or disabled WebGL?</b></summary>
<br/>
<code>PerformanceContext.jsx</code> inspects CPU core count, device memory, WebGL software renderers, and <code>prefers-reduced-motion</code>. Low-tier devices lower DPR and particle counts automatically, while no-WebGL environments display clean interactive HTML fallbacks (including on <code>/readme</code> and <code>/world</code>).
</details>

---

## 12. Project Identity

- **Project Name:** `aetheria-fullstack` (*Aetheria: OneWar Universe & Volume One — The Unwritten Absolute*)
- **Repository Version:** `2.0.0` (verified in root `package.json`)
- **Source Repository:** [`github.com/darshilvrana/Aetheria`](https://github.com/darshilvrana/Aetheria)
- **Live Interactive 3D Documentation:** [`/readme`](https://aetheria-xi-plum.vercel.app/readme)
