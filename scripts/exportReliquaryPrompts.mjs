import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, '..');
const MANIFEST_PATH = path.join(REPO_ROOT, 'images', 'reliquary', 'reliquary_manifest.json');
const OUTPUT_PATH = path.join(REPO_ROOT, 'images', 'reliquary', 'GOOGLE_FLOW_PROMPTS.md');

const SECTION_ORDER = [
  { key: 'story', title: '1. Story & Novel Chapter Relics (Prioritized First)' },
  { key: 'primordial-absolute', title: '2. Tier VIII — Primordial / Absolute Artifacts' },
  { key: 'god', title: '3. Tier VII — God-Tier Artifacts' },
  { key: 'demigod', title: '4. Tier VI — Demigod-Tier Artifacts' },
  { key: 'saint', title: '5. Tier V — Saint-Tier Artifacts' },
  { key: 'emperor', title: '6. Tier IV — Emperor-Tier Artifacts' },
  { key: 'sovereign', title: '7. Tier III — Sovereign Artifacts' },
  { key: 'enhanced-mortal', title: '8. Tier II — Enhanced Mortal Artifacts' },
  { key: 'mortal', title: '9. Tier I — Mortal Artifacts' },
];

function main() {
  const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
  const usedIds = new Set();

  const buckets = Object.fromEntries(SECTION_ORDER.map((s) => [s.key, []]));

  const storyItems = (manifest.artifacts || [])
    .filter((a) => (a.chapterIds || []).length > 0)
    .sort((a, b) => Math.min(...a.chapterIds) - Math.min(...b.chapterIds) || b.powerLevel - a.powerLevel);

  for (const a of storyItems) {
    buckets.story.push(a);
    usedIds.add(a.id);
  }

  for (const a of manifest.artifacts || []) {
    if (usedIds.has(a.id)) continue;
    const bucket = buckets[a.tierId] ? a.tierId : 'mortal';
    buckets[bucket].push(a);
  }

  for (const key of Object.keys(buckets)) {
    if (key === 'story') continue;
    buckets[key].sort((a, b) => b.powerLevel - a.powerLevel || a.name.localeCompare(b.name));
  }

  const lines = [
    '# AETHERIA — Google Flow Reliquary Weapon & Artifact Prompt Bible (All 535 Entries)',
    '',
    '## How to Use with Google Flow (1 Image per Weapon / Artifact)',
    '1. Open **Google Flow** (Image Generation — Aspect Ratio **`1:1` Square**).',
    '2. For each weapon or relic below, copy its **Google Flow Prompt (`1:1`)**, generate the image, and either:',
    '   - Paste/upload the image straight into chat (I will save both primary + thumbnail, rebuild, validate, and push), **or**',
    '   - Save it directly to the shown `images/reliquary/...` filename (`.jpg`, `.png`, or `.webp`).',
    '3. After adding images directly to disk, run:',
    '   ```powershell',
    '   npm run build:reliquary-manifest ; npm run validate',
    '   ```',
    '',
    '---',
    '',
  ];

  let idx = 0;
  for (const sec of SECTION_ORDER) {
    const items = buckets[sec.key];
    if (!items.length) continue;
    lines.push(`## ${sec.title} (${items.length})`, '');
    for (const a of items) {
      idx += 1;
      const done = a.status?.primaryGenerated ? 'ALREADY GENERATED' : 'PENDING';
      const chapters = (a.chapterIds || []).length
        ? ` | **Chapters:** ${a.chapterIds.map((c) => `Ch.${c}`).join(', ')}`
        : '';
      lines.push(`### ${idx}. ${a.name}`);
      lines.push(
        `- **ID:** \`${a.id}\` | **Tier ${a.tierNumber}** (${a.classification}) | **Lv ${a.powerLevel}** | **Type:** ${a.typeCategory} | **Holder:** ${a.currentOwnerName || 'Archive Vault'}${chapters}`
      );
      lines.push(`- **Status:** \`${done}\` → Save to: \`${a.images.primary}\` *(Aspect Ratio: \`1:1\`)*`);
      lines.push('');
      lines.push('```text');
      lines.push(a.generationPrompt.prompt);
      lines.push('```');
      lines.push('');
      lines.push('---', '');
    }
  }

  fs.writeFileSync(OUTPUT_PATH, lines.join('\n') + '\n', 'utf8');
  console.log(JSON.stringify({ totalExported: idx, bytes: fs.statSync(OUTPUT_PATH).size, path: OUTPUT_PATH }));
}

main();
