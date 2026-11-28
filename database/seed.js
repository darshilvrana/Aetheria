import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { runMigrations } from './migrate.js';
import { createPgPool } from './pgClient.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, '../backend/.env') });
dotenv.config();

export async function seedDatabase(externalClient = null) {
  const seedPath = path.join(__dirname, 'seeds', 'volume_one_seed.json');
  if (!fs.existsSync(seedPath)) {
    throw new Error('Missing database/seeds/volume_one_seed.json. Run npm run export-seed first.');
  }

  const seed = JSON.parse(fs.readFileSync(seedPath, 'utf8'));

  const reliquaryPath = path.join(__dirname, 'seeds', 'reliquary_seed.json');
  const reliquarySeed = fs.existsSync(reliquaryPath)
    ? JSON.parse(fs.readFileSync(reliquaryPath, 'utf8'))
    : { artifacts: [] };

  const execute = async (client) => {
    await runMigrations(client);

    for (const arc of seed.arcs) {
      await client.query(
        `INSERT INTO arcs (
          id, arc_number, title, chapter_start, chapter_end, planned_count,
          level_range, power_tier, primary_continents, primary_kingdoms,
          core_theme, narrative_span, world_consequences
        ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9::jsonb,$10::jsonb,$11,$12::jsonb,$13)
        ON CONFLICT (id) DO UPDATE SET
          arc_number = EXCLUDED.arc_number,
          title = EXCLUDED.title,
          chapter_start = EXCLUDED.chapter_start,
          chapter_end = EXCLUDED.chapter_end,
          planned_count = EXCLUDED.planned_count,
          level_range = EXCLUDED.level_range,
          power_tier = EXCLUDED.power_tier,
          primary_continents = EXCLUDED.primary_continents,
          primary_kingdoms = EXCLUDED.primary_kingdoms,
          core_theme = EXCLUDED.core_theme,
          narrative_span = EXCLUDED.narrative_span,
          world_consequences = EXCLUDED.world_consequences`,
        [
          arc.id,
          arc.arcNumber,
          arc.title,
          arc.chapterStart,
          arc.chapterEnd,
          arc.plannedCount,
          arc.levelRange,
          arc.powerTier,
          JSON.stringify(arc.primaryContinents || []),
          JSON.stringify(arc.primaryKingdoms || []),
          arc.coreTheme,
          JSON.stringify(arc.narrativeSpan || {}),
          arc.worldConsequences,
        ]
      );
    }

    for (const ch of seed.chapters) {
      await client.query(
        `INSERT INTO chapters (
          id, slug, arc_id, arc_title, chapter_label, title, subtitle,
          year, era_id, protagonist_level, status, canon_status, release_date,
          word_count, read_time, summary, content, sections,
          continent_ids, kingdom_ids, character_ids, rune_ids, war_ids,
          frontline_ids, artifact_names, artifact_ids, preceding_event_ids, updated_at
        ) VALUES (
          $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,
          $17::jsonb,$18::jsonb,$19::jsonb,$20::jsonb,$21::jsonb,$22::jsonb,
          $23::jsonb,$24::jsonb,$25::jsonb,$26::jsonb,$27::jsonb,NOW()
        )
        ON CONFLICT (id) DO UPDATE SET
          slug = EXCLUDED.slug,
          arc_id = EXCLUDED.arc_id,
          arc_title = EXCLUDED.arc_title,
          chapter_label = EXCLUDED.chapter_label,
          title = EXCLUDED.title,
          subtitle = EXCLUDED.subtitle,
          year = EXCLUDED.year,
          era_id = EXCLUDED.era_id,
          protagonist_level = EXCLUDED.protagonist_level,
          status = EXCLUDED.status,
          canon_status = EXCLUDED.canon_status,
          release_date = EXCLUDED.release_date,
          word_count = EXCLUDED.word_count,
          read_time = EXCLUDED.read_time,
          summary = EXCLUDED.summary,
          content = EXCLUDED.content,
          sections = EXCLUDED.sections,
          continent_ids = EXCLUDED.continent_ids,
          kingdom_ids = EXCLUDED.kingdom_ids,
          character_ids = EXCLUDED.character_ids,
          rune_ids = EXCLUDED.rune_ids,
          war_ids = EXCLUDED.war_ids,
          frontline_ids = EXCLUDED.frontline_ids,
          artifact_names = EXCLUDED.artifact_names,
          artifact_ids = EXCLUDED.artifact_ids,
          preceding_event_ids = EXCLUDED.preceding_event_ids,
          updated_at = NOW()`,
        [
          ch.id,
          ch.slug,
          ch.arcId,
          ch.arcTitle,
          ch.chapterLabel,
          ch.title,
          ch.subtitle,
          ch.year,
          ch.eraId,
          ch.protagonistLevel || 1,
          ch.status || 'published',
          ch.canonStatus,
          ch.releaseDate,
          ch.wordCount,
          ch.readTime,
          ch.summary,
          JSON.stringify(ch.content || []),
          JSON.stringify(ch.sections || []),
          JSON.stringify(ch.continentIds || []),
          JSON.stringify(ch.kingdomIds || []),
          JSON.stringify(ch.characterIds || []),
          JSON.stringify(ch.runeIds || []),
          JSON.stringify(ch.warIds || []),
          JSON.stringify(ch.frontlineIds || []),
          JSON.stringify(ch.artifactNames || []),
          JSON.stringify(ch.artifactIds || []),
          JSON.stringify(ch.precedingEventIds || []),
        ]
      );
    }

    const metaEntries = [
      ['volumeMetadata', seed.volumeMetadata],
      ['seriesBible', seed.seriesBible],
      ['continuityLedger', seed.continuityLedger],
    ];
    for (const [key, payload] of metaEntries) {
      await client.query(
        `INSERT INTO novel_meta (key, payload, updated_at)
         VALUES ($1, $2::jsonb, NOW())
         ON CONFLICT (key) DO UPDATE SET payload = EXCLUDED.payload, updated_at = NOW()`,
        [key, JSON.stringify(payload)]
      );
    }

    for (const art of reliquarySeed.artifacts || []) {
      await client.query(
        `INSERT INTO artifacts (
          id, slug, name, alternate_name, tier_id, tier_number, classification,
          power_level, type_category, categories, rune_ids, associated_kingdom_ids,
          associated_continent_ids, original_owner_id, current_owner_id,
          creation_era_id, condition_status, first_appearance_chapter_id,
          chapter_ids, payload, updated_at
        ) VALUES (
          $1,$2,$3,$4,$5,$6,$7,$8,$9,$10::jsonb,$11::jsonb,$12::jsonb,
          $13::jsonb,$14,$15,$16,$17,$18,$19::jsonb,$20::jsonb,NOW()
        )
        ON CONFLICT (id) DO UPDATE SET
          slug = EXCLUDED.slug,
          name = EXCLUDED.name,
          alternate_name = EXCLUDED.alternate_name,
          tier_id = EXCLUDED.tier_id,
          tier_number = EXCLUDED.tier_number,
          classification = EXCLUDED.classification,
          power_level = EXCLUDED.power_level,
          type_category = EXCLUDED.type_category,
          categories = EXCLUDED.categories,
          rune_ids = EXCLUDED.rune_ids,
          associated_kingdom_ids = EXCLUDED.associated_kingdom_ids,
          associated_continent_ids = EXCLUDED.associated_continent_ids,
          original_owner_id = EXCLUDED.original_owner_id,
          current_owner_id = EXCLUDED.current_owner_id,
          creation_era_id = EXCLUDED.creation_era_id,
          condition_status = EXCLUDED.condition_status,
          first_appearance_chapter_id = EXCLUDED.first_appearance_chapter_id,
          chapter_ids = EXCLUDED.chapter_ids,
          payload = EXCLUDED.payload,
          updated_at = NOW()`,
        [
          art.id,
          art.slug,
          art.name,
          art.alternateName || null,
          art.tierId,
          art.tierNumber,
          art.classification,
          art.powerLevel,
          art.typeCategory,
          JSON.stringify(art.categories || []),
          JSON.stringify(art.runeIds || []),
          JSON.stringify(art.associatedKingdomIds || []),
          JSON.stringify(art.associatedContinentIds || []),
          art.originalOwnerId || null,
          art.currentOwnerId || null,
          art.creationEraId || 'rune',
          art.conditionStatus || 'Active',
          art.firstAppearanceChapterId || null,
          JSON.stringify(art.chapterIds || []),
          JSON.stringify(art),
        ]
      );

      for (const app of art.chapterAppearances || []) {
        await client.query(
          `INSERT INTO chapter_artifacts (chapter_id, artifact_id, appearance_type, summary)
           VALUES ($1, $2, $3, $4)
           ON CONFLICT (chapter_id, artifact_id) DO UPDATE SET
             appearance_type = EXCLUDED.appearance_type,
             summary = EXCLUDED.summary`,
          [app.chapterId, art.id, app.eventType || 'Featured', app.summary || null]
        );
      }
    }

    return {
      arcsCount: seed.arcs.length,
      chaptersCount: seed.chapters.length,
      artifactsCount: (reliquarySeed.artifacts || []).length,
    };
  };

  if (externalClient) {
    return execute(externalClient);
  }

  if (!process.env.DATABASE_URL) {
    throw new Error('DATABASE_URL is not configured. Set it in backend/.env before seeding.');
  }

  const pool = await createPgPool(process.env.DATABASE_URL);
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const summary = await execute(client);
    await client.query('COMMIT');
    const target = pool.isPglite ? `local persistent PGlite (${pool.dataDir})` : 'PostgreSQL';
    console.log(
      `Seeded ${summary.arcsCount} arcs, ${summary.chaptersCount} chapters, and ${summary.artifactsCount} Grand Reliquary artifacts into ${target}.`
    );
    return summary;
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
    await pool.end();
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  seedDatabase().catch((err) => {
    console.error('Database seed failed:', err);
    process.exit(1);
  });
}
