import fs from 'fs';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function main() {
  const chaptersModulePath = path.resolve(__dirname, '../frontend/src/data/chapters.js');
  const continuityModulePath = path.resolve(__dirname, '../frontend/src/data/novel/continuity.js');
  const artifactsModulePath = path.resolve(__dirname, '../frontend/src/data/artifacts.js');

  const chaptersMod = await import(pathToFileURL(chaptersModulePath).href);
  const continuityMod = await import(pathToFileURL(continuityModulePath).href);
  const artifactsMod = await import(pathToFileURL(artifactsModulePath).href);

  const {
    CHAPTERS_DATA,
    VOLUME_METADATA,
    VOLUME_ONE_SERIES_BIBLE,
    VOLUME_ONE_ROADMAP,
  } = chaptersMod;

  const { NOVEL_CONTINUITY_LEDGER } = continuityMod;
  const { ARTIFACTS_DATA } = artifactsMod;

  const fullChapters = [];
  for (const ch of CHAPTERS_DATA) {
    let content = ch.content;
    if (!Array.isArray(content) || content.length === 0) {
      const chPath = path.resolve(__dirname, `../frontend/src/data/novel/chapter${ch.id}.js`);
      if (fs.existsSync(chPath)) {
        const chMod = await import(pathToFileURL(chPath).href);
        const key = `CHAPTER${ch.id}_PARAGRAPHS`;
        if (Array.isArray(chMod[key])) {
          content = chMod[key];
        }
      }
    }
    const wordCount = Array.isArray(content) && content.length > 0
      ? content.join(' ').trim().split(/\s+/).filter(Boolean).length
      : ch.wordCount;
    if (ch.status === 'published' && wordCount < 3000) {
      throw new Error(`Published chapter ${ch.id} has only ${wordCount} words (minimum 3000 required).`);
    }
    const artifactIds = [
      ...new Set([
        ...(ch.artifactIds || []),
        ...ARTIFACTS_DATA.filter((a) => (a.chapterIds || []).includes(ch.id)).map((a) => a.id),
      ]),
    ];
    fullChapters.push({ ...ch, content: content || [], wordCount, artifactIds });
  }

  const outDir = path.join(__dirname, 'seeds');
  fs.mkdirSync(outDir, { recursive: true });

  const snapshot = {
    generatedAt: new Date().toISOString(),
    volumeMetadata: VOLUME_METADATA,
    seriesBible: VOLUME_ONE_SERIES_BIBLE,
    continuityLedger: NOVEL_CONTINUITY_LEDGER,
    arcs: VOLUME_ONE_ROADMAP,
    chapters: fullChapters,
  };

  const outPath = path.join(outDir, 'volume_one_seed.json');
  fs.writeFileSync(outPath, JSON.stringify(snapshot, null, 2), 'utf8');

  const reliquaryPath = path.join(outDir, 'reliquary_seed.json');
  fs.writeFileSync(
    reliquaryPath,
    JSON.stringify({ generatedAt: snapshot.generatedAt, total: ARTIFACTS_DATA.length, artifacts: ARTIFACTS_DATA }, null, 2),
    'utf8'
  );

  console.log(
    `Exported ${snapshot.chapters.length} chapters (${snapshot.chapters.reduce((s, c) => s + c.wordCount, 0)} words), ${snapshot.arcs.length} arcs, and ${ARTIFACTS_DATA.length} Grand Reliquary artifacts.`
  );
}

main().catch((err) => {
  console.error('Seed snapshot export failed:', err);
  process.exit(1);
});
