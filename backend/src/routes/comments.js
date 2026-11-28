import { Router } from 'express';
import { z } from 'zod';
import { requireAuth } from '../middleware/auth.js';
import { asyncHandler, HttpError } from '../middleware/errorHandler.js';

const commentSchema = z.object({
  body: z.string().trim().min(2).max(1500),
});

export function createCommentsRouter(db) {
  const router = Router();

  router.get(
    '/chapters/:chapterId/comments',
    asyncHandler(async (req, res) => {
      const chapterId = Number(req.params.chapterId);
      const limit = Math.min(50, Math.max(1, Number(req.query.limit) || 20));
      const page = Math.max(1, Number(req.query.page) || 1);
      const offset = (page - 1) * limit;

      const [rowsRes, countRes] = await Promise.all([
        db.query(
          `SELECT c.id, c.chapter_id, c.user_id, c.body, c.created_at,
                  u.username, COALESCE(p.current_rank_index, 0) AS rank_index
           FROM chapter_comments c
           JOIN users u ON u.id = c.user_id
           LEFT JOIN player_progression p ON p.user_id = u.id
           WHERE c.chapter_id = $1
           ORDER BY c.created_at DESC
           LIMIT $2 OFFSET $3`,
          [chapterId, limit, offset]
        ),
        db.query(`SELECT COUNT(*)::int AS total FROM chapter_comments WHERE chapter_id = $1`, [chapterId]),
      ]);

      res.json({
        comments: rowsRes.rows.map((r) => ({
          id: r.id,
          chapterId: r.chapter_id,
          userId: r.user_id,
          username: r.username,
          rankIndex: r.rank_index,
          body: r.body,
          createdAt: r.created_at,
        })),
        total: countRes.rows[0]?.total || 0,
      });
    })
  );

  router.post(
    '/chapters/:chapterId/comments',
    requireAuth,
    asyncHandler(async (req, res) => {
      const chapterId = Number(req.params.chapterId);
      const { body } = commentSchema.parse(req.body);

      const chRes = await db.query(`SELECT id FROM chapters WHERE id = $1 LIMIT 1`, [chapterId]);
      if (chRes.rows.length === 0) {
        throw new HttpError(404, `Chapter #${chapterId} not found.`);
      }

      const insertRes = await db.query(
        `INSERT INTO chapter_comments (chapter_id, user_id, body)
         VALUES ($1, $2, $3)
         RETURNING id, chapter_id, user_id, body, created_at`,
        [chapterId, req.user.id, body]
      );
      const row = insertRes.rows[0];
      res.status(201).json({
        comment: {
          id: row.id,
          chapterId: row.chapter_id,
          userId: row.user_id,
          username: req.user.username,
          body: row.body,
          createdAt: row.created_at,
        },
      });
    })
  );

  router.delete(
    '/comments/:commentId',
    requireAuth,
    asyncHandler(async (req, res) => {
      const commentId = Number(req.params.commentId);
      const existing = await db.query(`SELECT id, user_id FROM chapter_comments WHERE id = $1`, [commentId]);
      if (existing.rows.length === 0) {
        throw new HttpError(404, 'Comment not found.');
      }
      if (existing.rows[0].user_id !== req.user.id && req.user.role !== 'admin') {
        throw new HttpError(403, 'Not authorized to delete this comment.');
      }
      await db.query(`DELETE FROM chapter_comments WHERE id = $1`, [commentId]);
      res.json({ ok: true });
    })
  );

  return router;
}
