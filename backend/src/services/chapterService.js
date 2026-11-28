import { HttpError } from '../middleware/errorHandler.js';

export function computeWordCount(paragraphs = []) {
  return paragraphs.join(' ').trim().split(/\s+/).filter(Boolean).length;
}

export function computeReadTime(wordCount) {
  const mins = Math.max(1, Math.ceil(wordCount / 225));
  return `${mins} min read`;
}

export function extractSections(paragraphs = []) {
  const sections = [];
  paragraphs.forEach((p, idx) => {
    if (typeof p === 'string' && /^Section\s+[IVXLC]+\s+[—-]/i.test(p.trim())) {
      sections.push({
        id: `sec-${idx}`,
        paragraphIndex: idx,
        title: p.trim(),
      });
    }
  });
  return sections;
}

function mapChapterSummaryRow(row) {
  return {
    id: row.id,
    slug: row.slug,
    arcId: row.arc_id,
    arcTitle: row.arc_title,
    chapterLabel: row.chapter_label,
    title: row.title,
    subtitle: row.subtitle,
    year: row.year,
    eraId: row.era_id,
    protagonistLevel: row.protagonist_level,
    status: row.status,
    canonStatus: row.canon_status,
    releaseDate: row.release_date,
    wordCount: row.word_count,
    readTime: row.read_time,
    summary: row.summary,
    sectionsCount: Array.isArray(row.sections) ? row.sections.length : 0,
    meetsMinimumWordCount: row.word_count >= 3000,
  };
}

function mapFullChapterRow(row) {
  return {
    ...mapChapterSummaryRow(row),
    content: row.content || [],
    sections: row.sections || [],
    continentIds: row.continent_ids || [],
    kingdomIds: row.kingdom_ids || [],
    characterIds: row.character_ids || [],
    runeIds: row.rune_ids || [],
    warIds: row.war_ids || [],
    frontlineIds: row.frontline_ids || [],
    artifactNames: row.artifact_names || [],
    artifactIds: row.artifact_ids || [],
    precedingEventIds: row.preceding_event_ids || [],
  };
}

export function createChapterService(db) {
  return {
    async listChapters({ page = 1, limit = 50, arcId = 'all', search = '', status = 'published', includeAllStatuses = false }) {
      const conditions = [];
      const values = [];

      if (!includeAllStatuses) {
        values.push(status);
        conditions.push(`status = $${values.length}`);
      } else if (status && status !== 'all') {
        values.push(status);
        conditions.push(`status = $${values.length}`);
      }

      if (arcId && arcId !== 'all') {
        values.push(arcId);
        conditions.push(`arc_id = $${values.length}`);
      }

      if (search && search.trim()) {
        values.push(`%${search.trim()}%`);
        const idx = values.length;
        conditions.push(`(title ILIKE $${idx} OR subtitle ILIKE $${idx} OR summary ILIKE $${idx})`);
      }

      const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
      const countRes = await db.query(
        `SELECT COUNT(*)::int AS total, COALESCE(SUM(word_count), 0)::int AS total_words FROM chapters ${whereClause}`,
        values
      );
      const total = countRes.rows[0]?.total || 0;
      const totalWords = countRes.rows[0]?.total_words || 0;

      const safeLimit = Math.min(100, Math.max(1, Number(limit) || 50));
      const safePage = Math.max(1, Number(page) || 1);
      const offset = (safePage - 1) * safeLimit;

      values.push(safeLimit);
      const limitIdx = values.length;
      values.push(offset);
      const offsetIdx = values.length;

      const listRes = await db.query(
        `SELECT id, slug, arc_id, arc_title, chapter_label, title, subtitle, year, era_id,
                protagonist_level, status, canon_status, release_date, word_count, read_time,
                summary, sections
         FROM chapters
         ${whereClause}
         ORDER BY id ASC
         LIMIT $${limitIdx} OFFSET $${offsetIdx}`,
        values
      );

      return {
        items: listRes.rows.map(mapChapterSummaryRow),
        pagination: {
          page: safePage,
          limit: safeLimit,
          total,
          totalPages: Math.max(1, Math.ceil(total / safeLimit)),
        },
        totalWords,
      };
    },

    async getChapterByIdOrSlug(idOrSlug, { includeUnpublished = false } = {}) {
      const numericId = Number(idOrSlug);
      const isNum = Number.isInteger(numericId) && String(numericId) === String(idOrSlug).trim();
      const whereField = isNum ? 'id = $1' : 'LOWER(slug) = LOWER($1)';
      const statusClause = includeUnpublished ? '' : `AND status = 'published'`;

      const res = await db.query(
        `SELECT * FROM chapters WHERE ${whereField} ${statusClause} LIMIT 1`,
        [isNum ? numericId : String(idOrSlug).trim()]
      );

      if (res.rows.length === 0) {
        throw new HttpError(404, `Chapter "${idOrSlug}" not found.`);
      }

      const chapter = mapFullChapterRow(res.rows[0]);

      const [prevRes, nextRes] = await Promise.all([
        db.query(
          `SELECT id, slug, chapter_label, title FROM chapters WHERE id < $1 AND status = 'published' ORDER BY id DESC LIMIT 1`,
          [chapter.id]
        ),
        db.query(
          `SELECT id, slug, chapter_label, title FROM chapters WHERE id > $1 AND status = 'published' ORDER BY id ASC LIMIT 1`,
          [chapter.id]
        ),
      ]);

      const prevRow = prevRes.rows[0] || null;
      const nextRow = nextRes.rows[0] || null;

      return {
        chapter,
        prevChapter: prevRow
          ? { id: prevRow.id, slug: prevRow.slug, chapterLabel: prevRow.chapter_label, title: prevRow.title }
          : null,
        nextChapter: nextRow
          ? { id: nextRow.id, slug: nextRow.slug, chapterLabel: nextRow.chapter_label, title: nextRow.title }
          : null,
      };
    },

    async getNovelOverview() {
      const [arcsRes, statsRes, metaRes] = await Promise.all([
        db.query(
          `SELECT a.*, COUNT(c.id) FILTER (WHERE c.status = 'published')::int AS published_count
           FROM arcs a
           LEFT JOIN chapters c ON c.arc_id = a.id
           GROUP BY a.id
           ORDER BY a.arc_number ASC`
        ),
        db.query(
          `SELECT COUNT(*)::int AS published_chapters,
                  COALESCE(SUM(word_count), 0)::int AS total_words
           FROM chapters
           WHERE status = 'published'`
        ),
        db.query(`SELECT key, payload FROM novel_meta`),
      ]);

      const metaMap = Object.fromEntries(metaRes.rows.map((r) => [r.key, r.payload]));
      const arcs = arcsRes.rows.map((a) => ({
        arcNumber: a.arc_number,
        id: a.id,
        title: a.title,
        chapterStart: a.chapter_start,
        chapterEnd: a.chapter_end,
        plannedCount: a.planned_count,
        publishedCount: a.published_count || 0,
        levelRange: a.level_range,
        powerTier: a.power_tier,
        primaryContinents: a.primary_continents,
        primaryKingdoms: a.primary_kingdoms,
        coreTheme: a.core_theme,
        narrativeSpan: a.narrative_span,
        worldConsequences: a.world_consequences,
      }));

      const plannedTotal = arcs.reduce((s, a) => s + a.plannedCount, 0);

      return {
        volumeMetadata: metaMap.volumeMetadata || null,
        seriesBible: metaMap.seriesBible || null,
        continuityLedger: metaMap.continuityLedger || null,
        roadmap: arcs,
        stats: {
          publishedChapters: statsRes.rows[0]?.published_chapters || 0,
          totalWords: statsRes.rows[0]?.total_words || 0,
          plannedChapters: plannedTotal,
          totalArcs: arcs.length,
        },
      };
    },

    async createOrUpdateChapter(input, existingId = null) {
      const wordCount = computeWordCount(input.content);
      const readTime = computeReadTime(wordCount);
      const sections = extractSections(input.content);

      if (input.status === 'published' && wordCount < 3000) {
        throw new HttpError(
          400,
          `Cannot publish chapter with ${wordCount} words. Strict canonical minimum is 3,000 actual words.`
        );
      }

      const arcRes = await db.query(`SELECT id, title FROM arcs WHERE id = $1`, [input.arcId]);
      if (arcRes.rows.length === 0) {
        throw new HttpError(400, `Invalid arcId "${input.arcId}".`);
      }

      const chapterId = existingId || input.id;
      const arcTitle = input.arcTitle || arcRes.rows[0].title;

      if (existingId) {
        const res = await db.query(
          `UPDATE chapters SET
            slug = $2,
            arc_id = $3,
            arc_title = $4,
            chapter_label = $5,
            title = $6,
            subtitle = $7,
            year = $8,
            era_id = $9,
            protagonist_level = $10,
            status = $11,
            canon_status = $12,
            release_date = $13,
            word_count = $14,
            read_time = $15,
            summary = $16,
            content = $17::jsonb,
            sections = $18::jsonb,
            continent_ids = $19::jsonb,
            kingdom_ids = $20::jsonb,
            character_ids = $21::jsonb,
            rune_ids = $22::jsonb,
            war_ids = $23::jsonb,
            frontline_ids = $24::jsonb,
            artifact_names = $25::jsonb,
            preceding_event_ids = $26::jsonb,
            updated_at = NOW()
          WHERE id = $1
          RETURNING *`,
          [
            chapterId,
            input.slug,
            input.arcId,
            arcTitle,
            input.chapterLabel,
            input.title,
            input.subtitle,
            input.year,
            input.eraId,
            input.protagonistLevel,
            input.status,
            input.canonStatus,
            input.releaseDate,
            wordCount,
            readTime,
            input.summary,
            JSON.stringify(input.content),
            JSON.stringify(sections),
            JSON.stringify(input.continentIds || []),
            JSON.stringify(input.kingdomIds || []),
            JSON.stringify(input.characterIds || []),
            JSON.stringify(input.runeIds || []),
            JSON.stringify(input.warIds || []),
            JSON.stringify(input.frontlineIds || []),
            JSON.stringify(input.artifactNames || []),
            JSON.stringify(input.precedingEventIds || []),
          ]
        );
        if (res.rows.length === 0) {
          throw new HttpError(404, `Chapter #${chapterId} not found.`);
        }
        return mapFullChapterRow(res.rows[0]);
      }

      const nextIdRes = chapterId
        ? { rows: [{ next_id: chapterId }] }
        : await db.query(`SELECT COALESCE(MAX(id), 0) + 1 AS next_id FROM chapters`);
      const resolvedId = nextIdRes.rows[0].next_id;

      const res = await db.query(
        `INSERT INTO chapters (
          id, slug, arc_id, arc_title, chapter_label, title, subtitle,
          year, era_id, protagonist_level, status, canon_status, release_date,
          word_count, read_time, summary, content, sections,
          continent_ids, kingdom_ids, character_ids, rune_ids, war_ids,
          frontline_ids, artifact_names, preceding_event_ids
        ) VALUES (
          $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,
          $17::jsonb,$18::jsonb,$19::jsonb,$20::jsonb,$21::jsonb,$22::jsonb,
          $23::jsonb,$24::jsonb,$25::jsonb,$26::jsonb
        ) RETURNING *`,
        [
          resolvedId,
          input.slug || `chapter-${resolvedId}`,
          input.arcId,
          arcTitle,
          input.chapterLabel || `Chapter ${resolvedId}`,
          input.title,
          input.subtitle,
          input.year || '1492 AE',
          input.eraId || 'rune',
          input.protagonistLevel || 1,
          input.status,
          input.canonStatus || `Volume One Canon • ${input.status}`,
          input.releaseDate || new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
          wordCount,
          readTime,
          input.summary,
          JSON.stringify(input.content),
          JSON.stringify(sections),
          JSON.stringify(input.continentIds || []),
          JSON.stringify(input.kingdomIds || []),
          JSON.stringify(input.characterIds || ['tr-aeth-1']),
          JSON.stringify(input.runeIds || []),
          JSON.stringify(input.warIds || []),
          JSON.stringify(input.frontlineIds || []),
          JSON.stringify(input.artifactNames || []),
          JSON.stringify(input.precedingEventIds || []),
        ]
      );
      return mapFullChapterRow(res.rows[0]);
    },

    async deleteChapter(id) {
      const res = await db.query(`DELETE FROM chapters WHERE id = $1 RETURNING id`, [Number(id)]);
      if (res.rows.length === 0) {
        throw new HttpError(404, `Chapter #${id} not found.`);
      }
      return { deletedId: res.rows[0].id };
    },
  };
}
