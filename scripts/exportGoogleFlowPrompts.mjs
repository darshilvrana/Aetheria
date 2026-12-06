import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, '..');
const MANIFEST_PATH = path.join(REPO_ROOT, 'images', 'characters', 'character_manifest.json');
const OUTPUT_PATH = path.join(REPO_ROOT, 'images', 'characters', 'GOOGLE_FLOW_PROMPTS.md');

const ORDER = [
  'protagonist',
  'monarchs',
  'commanders',
  'other_characters',
  'legendary_beings',
  'saints',
  'demigods',
  'gods',
];

const LABELS = {
  protagonist: '1. Protagonist (1)',
  monarchs: '2. Sovereign Monarchs & Rulers (21)',
  commanders: '3. Military Commanders & Generals (14)',
  other_characters: '4. Scholars, Tacticians & Guildmasters (17)',
  legendary_beings: '5. Hidden Legendary Beings (21)',
  saints: '6. Saints (27)',
  demigods: '7. Demigods (22)',
  gods: '8. Gods & Primordials (14)',
};

function main() {
  const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
  const lines = [
    '# AETHERIA — Google Flow Character Prompt Bible (All 137 Characters × 2 Prompts = 274)',
    '',
    '## How to Use with Google Flow (Best Character Consistency Workflow)',
    '1. Open **Google Flow** (Image Generation mode — **Imagen / Nano Banana**).',
    '2. For each character below:',
    '   - **Step A — Full-Body Character (`2:3` aspect ratio)**: Copy **Prompt 1 (Full-Body Character)**, generate, and download/save to the exact Full-Body filename shown (`.jpg` or `.png` — both are detected automatically).',
    '   - **Step B — Character Icon (`1:1` aspect ratio)**: Attach the Full-Body image you just generated as a **Subject / Reference Image** in Google Flow, copy **Prompt 2 (Character Icon)**, generate, and save to the exact Icon filename shown.',
    '   *(Using the Full-Body render as reference guarantees the exact same face, eyes, hair, and armor in both images!)*',
    '3. Whenever you finish a batch (or all 137), run:',
    '   ```powershell',
    '   npm run build:manifest ; npm run validate',
    '   ```',
    '   Every image saved to disk automatically activates across character cards, dossiers, leaderboards, kingdom directories, and chapters.',
    '',
    '---',
    '',
  ];

  let idx = 0;
  for (const cat of ORDER) {
    const group = manifest.characters.filter((c) => c.category === cat);
    lines.push(`## ${LABELS[cat]}`, '');
    for (const c of group) {
      idx += 1;
      const iconDone = c.status?.iconGenerated ? 'ALREADY GENERATED' : 'PENDING';
      const bodyDone = c.status?.fullBodyGenerated ? 'ALREADY GENERATED' : 'PENDING';

      lines.push(`### ${idx}. ${c.name} — *${c.title}*`);
      lines.push(
        `- **ID:** \`${c.characterId}\` | **Lv ${c.powerLevel}** (${c.classification}) | **Realm:** ${c.kingdomName || c.continentName} | **Weapon:** ${c.weapon}`
      );
      lines.push(`- **Icon Status:** \`${iconDone}\` → Save to: \`${c.images.icon}\` *(Aspect Ratio: \`1:1\`)*`);
      lines.push(`- **Full-Body Status:** \`${bodyDone}\` → Save to: \`${c.images.fullBody}\` *(Aspect Ratio: \`2:3\`)*`);
      lines.push('');
      lines.push('**Prompt 1 — Full-Body Character (`2:3`)**');
      lines.push('```text');
      lines.push(c.googleFlowPrompts.fullBodyPrompt);
      lines.push('```');
      lines.push('');
      lines.push('**Prompt 2 — Character Icon (`1:1`)**');
      lines.push('```text');
      lines.push(c.googleFlowPrompts.iconPrompt);
      lines.push('```');
      lines.push('');
      lines.push('---', '');
    }
  }

  fs.writeFileSync(OUTPUT_PATH, lines.join('\n') + '\n', 'utf8');
  console.log(JSON.stringify({ totalExported: idx, bytes: fs.statSync(OUTPUT_PATH).size, path: OUTPUT_PATH }));
}

main();
