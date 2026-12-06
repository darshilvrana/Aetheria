# Aetheria Visual Asset Library

Centralized canonical character icon and full-body portrait repository for **Aetheria: OneWar Universe**.

## Directory Layout

```text
images/
├── characters/
│   ├── icons/              # Square 1:1 head-and-shoulders thumbnails (UI cards, leaderboards, nav)
│   ├── full-body/          # Vertical 2:3 full-body portraits (character dossiers & inspect modals)
│   ├── character_manifest.json
│   └── generation_status.json
└── README.md
```

## Category Subfolders
Each asset lives in its canonical role/tier subfolder:
- `protagonist/` — Volume One Central Protagonist (`tr-aeth-1`)
- `monarchs/` — Emperors, Kings, Queens, Princes, Jarls, and Hereditary Sovereign Rulers
- `commanders/` — Grand Admirals, Marshals, Warlords, Generals, and Frontier Wardens
- `other_characters/` — Republic Premiers, Guildmasters, Alchemists, Diplomats, Oracles, and Scholars
- `legendary_beings/` — Emperor-Tier Transcendents & Primordial Titans (Lv 101–249 / Titans)
- `saints/` — Saint-Tier Existences (Lv 250–449)
- `demigods/` — Demigod-Tier Existences (Lv 450–699)
- `gods/` — God-Tier & Primordial-Tier Existences (Lv 700–998)

## Naming & Regeneration Workflow
- Filenames use stable character slugs: `<slug>-icon.<ext>` and `<slug>-full-body.<ext>`.
- Rebuild manifests & frontend bindings from disk cleanly after adding or updating any assets:
  ```bash
  node scripts/buildCharacterManifest.mjs
  ```
- During local Vite dev and `npm --prefix frontend run build`, `frontend/vite.config.js` serves and bundles `/images/characters/` directly from this directory.
