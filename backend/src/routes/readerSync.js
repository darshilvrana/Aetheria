import { Router } from 'express';
import { z } from 'zod';
import { requireAuth } from '../middleware/auth.js';
import { asyncHandler } from '../middleware/errorHandler.js';

const progressSchema = z.object({
  percent: z.number().int().min(0).max(100),
});

const mergeProgressSchema = z.object({
  entries: z.record(
    z.string(),
    z.object({
      percent: z.number().int().min(0).max(100),
    })
  ),
});

const bookmarkSchema = z.object({
  scrollY: z.number().int().min(0),
  percent: z.number().int().min(0).max(100),
  sectionTitle: z.string().max(240).optional(),
});

export function createReaderSyncRouter(db) {
  const router = Router();

  router.get(
    '/progress',
    requireAuth,
    asyncHandler(async (req, res) => {
      const result = await db.query(
        `SELECT chapter_id, percent, updated_at FROM reading_progress WHERE user_id = $1`,
        [req.user.id]
      );
      const map = {};
      for (const row of result.rows) {
        map[row.chapter_id] = {
          percent: row.percent,
          updatedAt: new Date(row.updated_at).getTime(),
        };
      }
      res.json({ progress: map });
    })
  );

  router.put(
    '/progress/:chapterId',
    requireAuth,
    asyncHandler(async (req, res) => {
      const chapterId = Number(req.params.chapterId);
      const { percent } = progressSchema.parse(req.body);
      const result = await db.query(
        `INSERT INTO reading_progress (user_id, chapter_id, percent, updated_at)
         VALUES ($1, $2, $3, NOW())
         ON CONFLICT (user_id, chapter_id) DO UPDATE SET
           percent = GREATEST(reading_progress.percent, EXCLUDED.percent),
           updated_at = NOW()
         RETURNING chapter_id, percent, updated_at`,
        [req.user.id, chapterId, percent]
      );
      const row = result.rows[0];
      res.json({
        chapterId: row.chapter_id,
        percent: row.percent,
        updatedAt: new Date(row.updated_at).getTime(),
      });
    })
  );

  router.post(
    '/progress/merge',
    requireAuth,
    asyncHandler(async (req, res) => {
      const { entries } = mergeProgressSchema.parse(req.body);
      for (const [rawId, entry] of Object.entries(entries)) {
        const chapterId = Number(rawId);
        if (!Number.isInteger(chapterId) || chapterId <= 0) continue;
        await db.query(
          `INSERT INTO reading_progress (user_id, chapter_id, percent, updated_at)
           SELECT $1, id, $3, NOW() FROM chapters WHERE id = $2
           ON CONFLICT (user_id, chapter_id) DO UPDATE SET
             percent = GREATEST(reading_progress.percent, EXCLUDED.percent),
             updated_at = NOW()`,
          [req.user.id, chapterId, entry.percent]
        );
      }
      const result = await db.query(
        `SELECT chapter_id, percent, updated_at FROM reading_progress WHERE user_id = $1`,
        [req.user.id]
      );
      const map = {};
      for (const row of result.rows) {
        map[row.chapter_id] = {
          percent: row.percent,
          updatedAt: new Date(row.updated_at).getTime(),
        };
      }
      res.json({ progress: map });
    })
  );

  router.get(
    '/bookmarks',
    requireAuth,
    asyncHandler(async (req, res) => {
      const result = await db.query(
        `SELECT chapter_id, scroll_y, percent, section_title, saved_at
         FROM bookmarks WHERE user_id = $1`,
        [req.user.id]
      );
      const map = {};
      for (const row of result.rows) {
        map[row.chapter_id] = {
          scrollY: row.scroll_y,
          percent: row.percent,
          sectionTitle: row.section_title,
          savedAt: new Date(row.saved_at).getTime(),
        };
      }
      res.json({ bookmarks: map });
    })
  );

  router.put(
    '/bookmarks/:chapterId',
    requireAuth,
    asyncHandler(async (req, res) => {
      const chapterId = Number(req.params.chapterId);
      const data = bookmarkSchema.parse(req.body);
      const result = await db.query(
        `INSERT INTO bookmarks (user_id, chapter_id, scroll_y, percent, section_title, saved_at)
         VALUES ($1, $2, $3, $4, $5, NOW())
         ON CONFLICT (user_id, chapter_id) DO UPDATE SET
           scroll_y = EXCLUDED.scroll_y,
           percent = EXCLUDED.percent,
           section_title = EXCLUDED.section_title,
           saved_at = NOW()
         RETURNING chapter_id, scroll_y, percent, section_title, saved_at`,
        [req.user.id, chapterId, data.scrollY, data.percent, data.sectionTitle || null]
      );
      const row = result.rows[0];
      res.json({
        bookmark: {
          scrollY: row.scroll_y,
          percent: row.percent,
          sectionTitle: row.section_title,
          savedAt: new Date(row.saved_at).getTime(),
        },
      });
    })
  );

  router.delete(
    '/bookmarks/:chapterId',
    requireAuth,
    asyncHandler(async (req, res) => {
      await db.query(`DELETE FROM bookmarks WHERE user_id = $1 AND chapter_id = $2`, [
        req.user.id,
        Number(req.params.chapterId),
      ]);
      res.json({ ok: true });
    })
  );

  return router;
}
