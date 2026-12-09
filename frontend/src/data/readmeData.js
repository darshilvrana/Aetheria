import { CONTINENTS_DATA } from './continents.js';
import { KINGDOMS_DATA, EMPIRES_DATA, LEADERS_DATA } from './worldData.js';
import { ARTIFACTS_DATA, ARTIFACT_TIERS } from './artifacts.js';
import { ARMORIES_DATA } from './armories.js';
import { WARS_DATA, ACTIVE_FRONTLINES_DATA } from './wars.js';
import { RUNES_DATA } from './runes.js';
import { ERAS_DATA } from './eras.js';
import { CHAPTERS_DATA } from './chapters.js';
import { VOLUME_ONE_ROADMAP, TOTAL_PLANNED_VOLUME_CHAPTERS } from './novel/roadmap.js';
import { CANONICAL_PLAYER_RANKS } from './playerProgression.js';
import { CHARACTER_MEDIA_BY_ID } from './characterMedia.js';
import { RELIQUARY_MEDIA_BY_ID } from './reliquaryMedia.js';

const CHAR_MEDIA_LIST = Object.values(CHARACTER_MEDIA_BY_ID);
const REL_MEDIA_LIST = Object.values(RELIQUARY_MEDIA_BY_ID);

export const LIVE_REPO_METRICS = {
  continents: CONTINENTS_DATA.length,
  kingdoms: KINGDOMS_DATA.length,
  empires: EMPIRES_DATA.length,
  indexedIndividuals: LEADERS_DATA.length,
  artifacts: ARTIFACTS_DATA.length,
  artifactTiers: ARTIFACT_TIERS.length,
  armories: ARMORIES_DATA.length,
  wars: WARS_DATA.length,
  activeFrontlines: ACTIVE_FRONTLINES_DATA.length,
  runes: RUNES_DATA.length,
  eras: ERAS_DATA.length,
  publishedChapters: CHAPTERS_DATA.length,
  publishedWords: CHAPTERS_DATA.reduce((sum, ch) => sum + (ch.wordCount || 0), 0),
  plannedChapters: TOTAL_PLANNED_VOLUME_CHAPTERS,
  plannedArcs: VOLUME_ONE_ROADMAP.length,
  playerRanks: CANONICAL_PLAYER_RANKS.length,
  generatedCharacterIcons: CHAR_MEDIA_LIST.filter((m) => m.iconGenerated).length,
  generatedCharacterPortraits: CHAR_MEDIA_LIST.filter((m) => m.fullBodyGenerated).length,
  generatedArtifactArt: REL_MEDIA_LIST.filter((m) => m.hasPrimary).length,
};

export const README_TOC_SECTIONS = [
  { id: 'overview', label: '01. Project Overview' },
  { id: 'world', label: '02. Explore Aetheria' },
  { id: 'features', label: '03. Website Sections & Explorer' },
  { id: 'tech-stack', label: '04. Technology Stack' },
  { id: 'architecture', label: '05. Project Architecture' },
  { id: 'data-sync', label: '06. Data & World Sync' },
  { id: 'installation', label: '07. Installation & Setup' },
  { id: 'user-guide', label: '08. User Guide' },
  { id: 'developer-guide', label: '09. Developer Guide' },
  { id: 'roadmap', label: '10. Roadmap & Asset Coverage' },
  { id: 'faq', label: '11. FAQ & Troubleshooting' },
  { id: 'credits', label: '12. Project Identity' },
];

export const WEBSITE_FEATURE_EXPLORER = [
  {
    id: 'world-map',
    title: 'Interactive 3D Planetary Globe',
    route: '/world',
    category: 'World & Geography',
    summary:
      'Spherical Three.js WebGL globe displaying all 7 distinct continents, 52 sovereign kingdom territories, capitals, borders, coastal lighting, and a lightweight 2D/low-tier fallback.',
    details:
      'Built inside WorldGlobeCanvas.jsx & WorldMapCanvas.jsx using React Three Fiber and geospatial polygons from worldMapData.js. Clicking any continent rotates the camera smoothly and opens sovereign territory stats.',
    connections: ['7 Continents', '52 Kingdoms', 'Border Polygons', 'Adaptive Performance'],
    previewImage: null,
  },
  {
    id: 'kingdoms-empires',
    title: 'Kingdoms & Imperial Hegemonies',
    route: '/kingdoms',
    category: 'World & Geography',
    summary:
      'Complete profiles for 52 sovereign realms grouped under 7 continental empires—documenting rulers, government structure, capitals, populations, armies, and royal treasuries.',
    details:
      'Combines worldData.js, canonEnrichment.js, and worldGraph.js so every kingdom page links directly to its ruling dynasty, national armory, war frontlines, artifacts, and chapter appearances.',
    connections: ['Ruler Profiles', 'National Armories', 'Alliances & Conflicts', 'Chapters'],
    previewImage: '/images/characters/full-body/monarchs/valerius-caesar-full-body.jpg',
  },
  {
    id: 'characters',
    title: 'Characters, Monarchs & Cosmic Entities',
    route: '/supremes',
    category: 'Characters & Power',
    summary:
      'Searchable directory & classified dossiers covering all 137 indexed individuals—from Lv 1–100 mortal monarchs to Lv 101–999 Emperors, Saints, Demigods, Gods, and Aetherion-Zero.',
    details:
      'Displays icons and full-body portraits via characterMedia.js & CharacterVisual.jsx (3 icons + 4 portraits generated so far; pending slots cleanly marked). Includes age, lineage, combat skills, weaknesses, and spoiler decryption for hidden existences.',
    connections: ['0–999 Scaling', 'Artifacts Owned', 'Recorded Wars', 'Chapter Appearances'],
    previewImage: '/images/characters/full-body/protagonist/aetherion-zero-full-body.jpg',
  },
  {
    id: 'weapons-artifacts',
    title: 'Weapons & Artifacts (Grand Reliquary)',
    route: '/reliquary',
    category: 'Arsenal & Lore',
    summary:
      'Filterable archive of 535 canonical weapons, royal regalia, cathedral keys, runepunk instruments, and Primordial relics across 8 power tiers and 16 royal armories.',
    details:
      'Supports side-by-side comparison (up to 3 items), creator/owner/status/rune/era/armory filters, PostgreSQL API querying (/api/artifacts), and high-res artwork lightbox via reliquaryMedia.js.',
    connections: ['Creators & Forges', 'Custody History', '6 Runes', '195 Chapter Links'],
    previewImage: '/images/reliquary/primordial-relics/art-prim-ch1-zero-tablet-the-subterranean-zero-tablet-of-halo.jpg',
  },
  {
    id: 'wars-archive',
    title: 'Strategic War Radar & Historical Conflicts',
    route: '/wars',
    category: 'World & Geography',
    summary:
      'Interactive geopolitical radar plotting 19 documented wars and 7 active frontlines across Siege, Land, Aerial, Naval, and Covert domains spanning all four eras.',
    details:
      'Every war opens into a dedicated dossier (/wars/:id) linking opposing factions, commanders, battle timelines, treaty consequences, and artifacts deployed in combat.',
    connections: ['WarRadarMap.jsx', 'Commanders', 'Relics Deployed', 'Era Timeline'],
    previewImage: null,
  },
  {
    id: 'runes-timeline',
    title: 'Elemental Runes & 4-Era Timeline',
    route: '/runes',
    category: 'Arsenal & Lore',
    summary:
      'Interactive 3D Rune Matrix showcasing the 6 foundational runes alongside a 20-event chronological archive from Era I (10,000 BCE) through Era IV prophecy.',
    details:
      'RuneCircleCanvas.jsx renders interactive rune geometry in Three.js while TimelinePage.jsx validates date order against character lifespans and artifact creation dates.',
    connections: ['6 Elemental Runes', 'Era I–IV', 'Canonical Validation', 'Chapters'],
    previewImage: null,
  },
  {
    id: 'webnovel-reader',
    title: 'Webnovel Library & Synchronized Reader',
    route: '/chapters',
    category: 'Reading & Accounts',
    summary:
      'Full Volume One portal hosting 110 published chapters (458,788 words) inside a 1,020-chapter / 12-arc roadmap, paired with cross-device reading position resume and inline lore tooltips.',
    details:
      'ChapterReaderPage.jsx syncs exact chapter, scroll offset, paragraph index, bookmarks, reading streaks, and custom typography preferences with PostgreSQL (/api/progress, /api/account) and includes a Role-Protected Author CMS at /admin.',
    connections: ['Continue Reading', 'Inline Lore Cards', 'Reader Customization', 'Author CMS'],
    previewImage: '/images/characters/full-body/monarchs/seraphina-lightbringer-full-body.jpg',
  },
  {
    id: 'auth-dashboard',
    title: 'Authentication, Sessions & Personal Archive',
    route: '/dashboard',
    category: 'Reading & Accounts',
    summary:
      'JWT + HTTP-only cookie authentication with email verification, password reset / recovery seal, active session revocation, Personal Library bookmarks, reading achievements, and JSON export.',
    details:
      'Powered by backend/src/routes/auth.js & account.js plus PostgreSQL schema migration 003_auth_and_dashboard.sql. Protects private user state with server-side session checks.',
    connections: ['Personal Library', '16 Player Ranks', 'Achievements', 'Session Control'],
    previewImage: null,
  },
];

export const TECH_STACK_CATEGORIES = [
  {
    id: 'frontend',
    label: 'Frontend UI',
    items: [
      { name: 'React 19', version: '^19.0.0', role: 'Component-based SPA architecture with lazy route code-splitting' },
      { name: 'React Router DOM', version: '^7.18.4', role: 'Client-side routing across 20+ universe, dossier, and account routes' },
      { name: 'Tailwind CSS', version: '^3.4.17', role: 'Dark obsidian & antique-gold design system with responsive breakpoints' },
      { name: 'Lucide React', version: '^0.475.0', role: 'Consistent thin-line iconography across navigation, filters, and dossiers' },
      { name: 'Howler.js', version: '^2.2.4', role: 'Optional toggleable ambient audio and subtle UI hover/click feedback' },
    ],
  },
  {
    id: '3d-motion',
    label: '3D & Motion',
    items: [
      { name: 'Three.js', version: '^0.173.0', role: 'WebGL rendering for the planetary globe, runes, gallery, and hero canvas' },
      { name: 'React Three Fiber + Drei', version: '^9.8.2 / ^10.7.9', role: 'Declarative 3D scenes, OrbitControls, Float, Html pins, and sparkles' },
      { name: 'Framer Motion', version: '^12.4.7', role: 'Accessible accordion reveals, nav indicator bars, and page transitions' },
      { name: 'GSAP', version: '^3.12.7', role: 'Scroll-linked & entrance timeline choreography' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend & Security',
    items: [
      { name: 'Node.js + Express', version: '^4.21.2', role: 'REST API serving chapters, artifacts, progression, comments, and user accounts' },
      { name: 'Zod', version: '^3.24.2', role: 'Strict request payload validation across auth and sync endpoints' },
      { name: 'bcryptjs + jsonwebtoken', version: '^2.4.3 / ^9.0.2', role: 'Salted password hashing and signed session JWT authentication' },
      { name: 'Helmet + Rate Limit', version: '^8.0.0 / ^7.5.0', role: 'Security headers, CORS enforcement, and /api/auth brute-force protection' },
    ],
  },
  {
    id: 'database',
    label: 'Database & Persistence',
    items: [
      { name: 'PostgreSQL (`pg`)', version: '^8.13.1', role: 'Primary relational persistence for users, chapters, artifacts, and sync state' },
      { name: 'PGlite (`@electric-sql/pglite`)', version: '^0.2.17', role: 'Zero-install embedded local PostgreSQL option (`pglite://database/local_pglite`)' },
      { name: 'SQL Migrations (001–003)', version: 'Custom Runner', role: 'Versioned DDL schema plus `database/prisma/schema.prisma` reference' },
    ],
  },
  {
    id: 'build-mobile',
    label: 'Build, PWA & Mobile',
    items: [
      { name: 'Vite', version: '^8.3.5', role: 'Dev proxy (`/api`), HMR, custom root `/images` bundler, and production chunks' },
      { name: 'PWA + Service Worker', version: 'Web Standard', role: 'Network-first `sw.js`, `manifest.webmanifest`, and custom generated icons' },
      { name: 'Android WebView Wrapper', version: 'AGP 9.0.1 / Kotlin', role: 'Standalone native Android APK (`com.aetheria.wargame`) with zero Chrome bar' },
    ],
  },
];

export const ARCHITECTURE_NODES = [
  {
    id: 'client',
    title: 'React 19 + Vite SPA (`frontend/`)',
    subtitle: '20+ lazy routes • Three.js 3D • Local canonical fallback',
    bullets: [
      'Loads universe canon cleanly from modular JS datasets in `src/data/`',
      'Synchronizes chapters, filters, bookmarks, and auth via `src/services/api.js`',
      'Adaptive `PerformanceContext` switches DPR & shadows across Low/Balanced/High devices',
    ],
  },
  {
    id: 'api',
    title: 'Express REST API (`backend/`)',
    subtitle: 'Helmet • CORS • Zod • Rate Limiting • JWT',
    bullets: [
      'Auth & Sessions: `/api/auth/*`, `/api/account/*` (`user_sessions`, `auth_tokens`)',
      'Catalog & Lore: `/api/chapters`, `/api/novel/overview`, `/api/artifacts`, `/api/progression`',
      'Reader State: `/api/progress`, `/api/bookmarks`, `/api/chapters/:chapterId/comments`',
    ],
  },
  {
    id: 'db',
    title: 'PostgreSQL / PGlite (`database/`)',
    subtitle: 'Migrations 001–003 • Seeded 110 Chapters + 535 Artifacts',
    bullets: [
      'Supports hosted Postgres (`postgresql://...`) or local embedded `pglite://database/local_pglite`',
      'Parameterized SQL queries enforce per-user ownership on reading progress & library records',
      'Idempotent seeding from `seeds/volume_one_seed.json` & `seeds/reliquary_seed.json`',
    ],
  },
  {
    id: 'media',
    title: 'Media & Mobile Pipelines (`images/`, `scripts/`, `android/`)',
    subtitle: 'Manifest-driven assets • WebView Live APK',
    bullets: [
      '`buildCharacterManifest.mjs` & `buildReliquaryManifest.mjs` emit slim frontend media registries',
      '`vite.config.js` copies generated assets into `dist/images/` excluding heavy JSON prompts',
      'Android APK wraps live Vercel production deployment in a dedicated hardware-accelerated WebView',
    ],
  },
];

export const ENTITY_RELATIONS = [
  { entity: 'Continents (7)', source: 'continents.js / worldMapData.js', linksTo: 'Kingdoms, Empires, Runes, Wars, Landmarks' },
  { entity: 'Kingdoms (52) & Empires (7)', source: 'worldData.js / canonEnrichment.js', linksTo: 'Rulers, Armories, Wars, Artifacts, Chapters' },
  { entity: 'Characters (137)', source: 'worldData.js / transcendents/*.js', linksTo: 'Power Tiers, Artifacts Owned, Wars, Character Media' },
  { entity: 'Weapons & Artifacts (535)', source: 'artifacts/tier1–tier8.js / armories.js', linksTo: 'Creators, Holders, Runes, Battles, Chapters' },
  { entity: 'Wars (19) & Frontlines (7)', source: 'wars.js', linksTo: 'Eras, Continents, Kingdoms, Commanders, Artifacts' },
  { entity: 'Runes (6) & Eras (4)', source: 'runes.js / eras.js', linksTo: 'Continents, Artifacts, Timeline Events, Novel Arcs' },
  { entity: 'Chapters (110 / 1,020 Planned)', source: 'chapters.js / novel/chapter*.js', linksTo: 'worldGraph.js resolves live entity cards per chapter' },
];

export const COMMAND_SNIPPETS = {
  install: `git clone https://github.com/darshilvrana/Aetheria.git\ncd Aetheria\nnpm run install:all`,
  envBackend: `# backend/.env\nPORT=5000\nNODE_ENV=development\nDATABASE_URL=pglite://database/local_pglite\nJWT_SECRET=replace-with-a-long-random-secret-key-min-32-chars\nJWT_EXPIRES_IN=7d\nADMIN_INVITE_CODE=replace-with-admin-invite-code\nFRONTEND_URL=http://localhost:5173`,
  envFrontend: `# frontend/.env\n# Leave blank in local development to use Vite's /api proxy\nVITE_API_BASE_URL=`,
  dbAndRun: `npm run db:migrate\nnpm run db:seed\n\n# Terminal 1 (API on :5000)\nnpm run dev:backend\n\n# Terminal 2 (Vite SPA on :5173)\nnpm run dev:frontend`,
  validateAndTest: `# Canonical lore, ages, artifacts, chapters & manifest integrity check\nnpm run validate\n\n# Backend & embedded PGlite integration tests\nnpm run test:backend\n\n# Production Vite frontend build\nnpm run build:frontend`,
  manifests: `# Rebuild slim runtime artwork maps after adding images to images/\nnpm run build:manifest\nnpm run build:reliquary-manifest`,
};

export const ROADMAP_COLUMNS = [
  {
    status: 'Implemented',
    badgeClass: 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300',
    items: [
      'Interactive 3D Planetary Globe (`/world`) with all 7 continents & 52 kingdom polygons',
      'Complete Dossiers for 52 Kingdoms, 7 Empires, and 137 Characters (`/kingdoms`, `/empires`, `/supremes`)',
      'Weapons & Artifacts archive (`/reliquary`) with 535 artifacts, 16 armories, comparison matrix, & filters',
      'Strategic War Radar & Individual War Dossiers (`/wars`, `/wars/:id`) covering 19 wars & 7 frontlines',
      'Full 110-Chapter Webnovel Library (`458,788` words) + Reading Sync + Author CMS (`/chapters`, `/admin`)',
      'Authentication, Session Management, Personal Library, Preferences & Achievements (`/dashboard`)',
      'Android Native WebView Live APK (`android/Aetheria-live-release.apk`) + PWA manifest & Service Worker',
    ],
  },
  {
    status: 'In Progress / Partial Media',
    badgeClass: 'bg-amber-500/15 border-amber-500/40 text-amber-300',
    items: [
      `Character Artwork: ${CHAR_MEDIA_LIST.filter((m) => m.iconGenerated).length}/137 icons and ${CHAR_MEDIA_LIST.filter((m) => m.fullBodyGenerated).length}/137 full-body portraits stored; remaining slots show honest pending badges`,
      `Weapons & Artifacts Artwork: ${REL_MEDIA_LIST.filter((m) => m.hasPrimary).length}/535 relics generated with thumbnails; 525 remaining prompts ready in GOOGLE_FLOW_PROMPTS.md`,
      'Gemini API batch generation script (`scripts/generateAllArtwork.mjs`) ready — requires a billing-enabled Tier-1 GEMINI_API_KEY (Free Tier enforces limit: 0 on image models)',
    ],
  },
  {
    status: 'Planned',
    badgeClass: 'bg-sky-500/15 border-sky-500/40 text-sky-300',
    items: [
      'Volume One Narrative Serialization: Arcs III through XII (Chapters 111–1,020 of master roadmap)',
      'Expanded Legendary Roster Entries: 300 unrecorded historical slots intentionally reserved for future arcs',
      'Era IV ("The Impending Ascension") post-1492 AE prophetic war outcomes tied to future chapters',
    ],
  },
];

export const FAQ_ITEMS = [
  {
    q: 'Do I need to install PostgreSQL separately to run Aetheria locally?',
    a: 'No. By default, backend/.env.example points DATABASE_URL to pglite://database/local_pglite, an embedded PostgreSQL engine managed cleanly by @electric-sql/pglite. You can switch to external PostgreSQL anytime by changing DATABASE_URL.',
  },
  {
    q: 'Why do most characters and weapons show "Artwork Pending" on the website?',
    a: 'All 137 characters and 535 weapons have canonical lore cards and generation prompts ready, while artwork is added in batches (without placeholder faking). Drop images into images/characters/ or images/reliquary/ and run the manifest scripts to activate them.',
  },
  {
    q: 'Does changing the website or adding images require rebuilding the Android APK?',
    a: 'No. The Android APK uses a live hardware-accelerated WebView wrapper targeting the hosted production deployment, so code updates, chapters, and new artwork pushed to main appear automatically.',
  },
  {
    q: 'Why did the API return a CORS error or 401 in local development?',
    a: 'Ensure FRONTEND_URL in backend/.env includes your exact browser origin (e.g. http://localhost:5173) and leave VITE_API_BASE_URL blank in frontend/.env when using Vite’s local /api proxy.',
  },
  {
    q: 'What happens on devices without WebGL or with reduced motion enabled?',
    a: 'PerformanceContext checks hardware threads, memory, WebGL software rasterizers, and prefers-reduced-motion. Low-end/no-WebGL environments downgrade particles/shadows automatically or switch to accessible HTML/CSS fallback views.',
  },
];
