import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, '..');

const CHAR_MANIFEST_PATH = path.join(REPO_ROOT, 'images', 'characters', 'character_manifest.json');
const REL_MANIFEST_PATH = path.join(REPO_ROOT, 'images', 'reliquary', 'reliquary_manifest.json');

function readDotEnvKey(filePath, keyName) {
  if (!fs.existsSync(filePath)) return null;
  const lines = fs.readFileSync(filePath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq === -1) continue;
    const k = trimmed.slice(0, eq).trim();
    if (k === keyName) {
      return trimmed.slice(eq + 1).trim().replace(/^["']|["']$/g, '') || null;
    }
  }
  return null;
}

function resolveGeminiApiKey() {
  if (process.env.GEMINI_API_KEY?.trim()) return process.env.GEMINI_API_KEY.trim();
  if (process.env.GOOGLE_API_KEY?.trim()) return process.env.GOOGLE_API_KEY.trim();
  const candidates = [
    path.join(REPO_ROOT, '.env'),
    path.join(REPO_ROOT, '.env.local'),
    path.join(REPO_ROOT, 'backend', '.env'),
  ];
  for (const f of candidates) {
    const val = readDotEnvKey(f, 'GEMINI_API_KEY') || readDotEnvKey(f, 'GOOGLE_API_KEY');
    if (val) return val;
  }
  return null;
}

function parseArgs(argv) {
  const opts = {
    only: 'all', // 'all' | 'characters' | 'reliquary'
    model: 'gemini-nano-banana-2.1',
    concurrency: 2,
    delayMs: 1200,
    limit: Infinity,
    dryRun: false,
  };
  for (const arg of argv) {
    if (arg === '--dry-run') opts.dryRun = true;
    else if (arg.startsWith('--only=')) opts.only = arg.split('=')[1];
    else if (arg.startsWith('--model=')) opts.model = arg.split('=')[1];
    else if (arg.startsWith('--concurrency=')) opts.concurrency = Math.max(1, Number(arg.split('=')[1]) || 2);
    else if (arg.startsWith('--delay-ms=')) opts.delayMs = Math.max(0, Number(arg.split('=')[1]) || 0);
    else if (arg.startsWith('--limit=')) opts.limit = Math.max(1, Number(arg.split('=')[1]) || 1);
  }
  return opts;
}

function extFromMime(mime) {
  const m = String(mime || '').toLowerCase();
  if (m.includes('png')) return '.png';
  if (m.includes('webp')) return '.webp';
  return '.jpg';
}

function hasAnyExistingVariant(targetRelPath) {
  const abs = path.join(REPO_ROOT, targetRelPath);
  const parsed = path.parse(abs);
  for (const ext of ['.jpg', '.jpeg', '.png', '.webp']) {
    const p = path.join(parsed.dir, `${parsed.name}${ext}`);
    if (fs.existsSync(p) && fs.statSync(p).size > 512) return p;
  }
  return null;
}

function replaceExt(relPath, newExt) {
  const parsed = path.parse(relPath);
  return path.join(parsed.dir, `${parsed.name}${newExt}`).replace(/\\/g, '/');
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

function rebuildManifests() {
  execFileSync('node', [path.join(REPO_ROOT, 'scripts', 'buildCharacterManifest.mjs')], { stdio: 'inherit' });
  execFileSync('node', [path.join(REPO_ROOT, 'scripts', 'buildReliquaryManifest.mjs')], { stdio: 'inherit' });
}

function collectJobs(only) {
  const jobs = [];

  if (only === 'all' || only === 'characters') {
    const charManifest = JSON.parse(fs.readFileSync(CHAR_MANIFEST_PATH, 'utf8'));
    for (const c of charManifest.characters || []) {
      if (!hasAnyExistingVariant(c.images.icon)) {
        jobs.push({
          kind: 'character-icon',
          id: c.characterId,
          label: `${c.name} (Icon)`,
          aspectRatio: '1:1',
          prompt: c.googleFlowPrompts.iconPrompt,
          targetRelPath: c.images.icon,
          thumbRelPath: null,
        });
      }
      if (!hasAnyExistingVariant(c.images.fullBody)) {
        jobs.push({
          kind: 'character-portrait',
          id: c.characterId,
          label: `${c.name} (Full-Body)`,
          aspectRatio: '2:3',
          prompt: c.googleFlowPrompts.fullBodyPrompt,
          targetRelPath: c.images.fullBody,
          thumbRelPath: null,
        });
      }
    }
  }

  if (only === 'all' || only === 'reliquary') {
    const relManifest = JSON.parse(fs.readFileSync(REL_MANIFEST_PATH, 'utf8'));
    for (const a of relManifest.artifacts || []) {
      if (!hasAnyExistingVariant(a.images.primary)) {
        jobs.push({
          kind: 'reliquary',
          id: a.id,
          label: `${a.name} (Tier ${a.tierNumber})`,
          aspectRatio: '1:1',
          prompt: a.generationPrompt.prompt,
          targetRelPath: a.images.primary,
          thumbRelPath: a.images.thumbnail,
        });
      }
    }
  }

  return jobs;
}

async function generateOne(ai, model, job) {
  let attempt = 0;
  while (attempt < 5) {
    attempt += 1;
    try {
      const interaction = await ai.interactions.create({
        model,
        input: job.prompt,
        response_format: {
          type: 'image',
          aspect_ratio: job.aspectRatio,
          image_size: '1K',
        },
      });

      const img = interaction.output_image;
      if (!img?.data) {
        throw new Error(`No output_image returned (status=${interaction.status})`);
      }

      const ext = extFromMime(img.mime_type);
      const outRel = replaceExt(job.targetRelPath, ext);
      const outAbs = path.join(REPO_ROOT, outRel);
      fs.mkdirSync(path.dirname(outAbs), { recursive: true });
      const buf = Buffer.from(img.data, 'base64');
      fs.writeFileSync(outAbs, buf);

      if (job.thumbRelPath) {
        const thumbRel = replaceExt(job.thumbRelPath, ext);
        const thumbAbs = path.join(REPO_ROOT, thumbRel);
        fs.mkdirSync(path.dirname(thumbAbs), { recursive: true });
        fs.writeFileSync(thumbAbs, buf);
      }

      return { ok: true, outRel, bytes: buf.length };
    } catch (err) {
      const msg = String(err?.message || err);
      const isHardZeroLimit = /limit:\s*0\b/i.test(msg);
      const isRetryable =
        !isHardZeroLimit && /429|RESOURCE_EXHAUSTED|500|502|503|504|ETIMEDOUT|ECONNRESET/i.test(msg);
      if (!isRetryable || attempt >= 5) {
        return { ok: false, error: msg };
      }
      const backoffMs = Math.min(60000, 3000 * Math.pow(2, attempt - 1));
      console.warn(`  [retry ${attempt}/5] ${job.label}: ${msg.slice(0, 120)} — waiting ${backoffMs / 1000}s`);
      await sleep(backoffMs);
    }
  }
  return { ok: false, error: 'Exhausted retries' };
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  const pendingJobs = collectJobs(opts.only);
  const queue = pendingJobs.slice(0, Number.isFinite(opts.limit) ? opts.limit : pendingJobs.length);

  const summary = {
    only: opts.only,
    model: opts.model,
    totalPending: pendingJobs.length,
    queuedNow: queue.length,
    characterIconsPending: pendingJobs.filter((j) => j.kind === 'character-icon').length,
    characterPortraitsPending: pendingJobs.filter((j) => j.kind === 'character-portrait').length,
    reliquaryPending: pendingJobs.filter((j) => j.kind === 'reliquary').length,
  };

  console.log('--- AETHERIA BATCH ARTWORK PIPELINE ---');
  console.log(JSON.stringify(summary, null, 2));

  if (opts.dryRun) {
    console.log('Dry-run complete. No images generated.');
    return;
  }

  if (queue.length === 0) {
    console.log('All requested assets are already present on disk!');
    rebuildManifests();
    return;
  }

  const apiKey = resolveGeminiApiKey();
  if (!apiKey) {
    console.error('\nERROR: GEMINI_API_KEY is not set.');
    console.error('Set GEMINI_API_KEY in a root .env file or in PowerShell before running:');
    console.error('  $env:GEMINI_API_KEY="AIza..." ; npm run generate:artwork\n');
    process.exit(1);
  }

  const ai = new GoogleGenAI({ apiKey });
  let completed = 0;
  let failed = 0;
  let index = 0;

  async function worker() {
    while (index < queue.length) {
      const currentIdx = index++;
      const job = queue[currentIdx];
      const res = await generateOne(ai, opts.model, job);
      if (res.ok) {
        completed += 1;
        console.log(`[${completed + failed}/${queue.length}] OK  ${job.label} -> ${res.outRel} (${Math.round(res.bytes / 1024)} KB)`);
      } else {
        failed += 1;
        console.error(`[${completed + failed}/${queue.length}] ERR ${job.label}: ${res.error}`);
      }
      if ((completed + failed) % 20 === 0 && completed > 0) {
        rebuildManifests();
      }
      if (opts.delayMs > 0) await sleep(opts.delayMs);
    }
  }

  await Promise.all(Array.from({ length: opts.concurrency }, () => worker()));
  rebuildManifests();

  console.log(JSON.stringify({ completed, failed, totalAttempted: queue.length }, null, 2));
  if (failed > 0 && completed === 0) {
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
