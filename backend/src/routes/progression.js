import { Router } from 'express';
import { z } from 'zod';
import { requireAuth } from '../middleware/auth.js';
import { asyncHandler } from '../middleware/errorHandler.js';

const progressionSchema = z.object({
  currentRankIndex: z.number().int().min(0).max(15),
  currentXP: z.number().int().min(0),
  battlesWon: z.number().int().min(0),
  territoriesClaimed: z.number().int().min(0),
});

function mapProgressionRow(row) {
  return {
    currentRankIndex: row.current_rank_index,
    currentXP: Number(row.current_xp),
    battlesWon: row.battles_won,
    territoriesClaimed: row.territories_claimed,
    updatedAt: row.updated_at,
  };
}

export function createProgressionRouter(db) {
  const router = Router();

  router.get(
    '/leaderboard',
    asyncHandler(async (_req, res) => {
      const result = await db.query(
        `SELECT u.username, p.current_rank_index, p.current_xp, p.battles_won, p.territories_claimed
         FROM player_progression p
         JOIN users u ON u.id = p.user_id
         ORDER BY p.current_xp DESC, p.current_rank_index DESC
         LIMIT 25`
      );
      res.json({
        leaderboard: result.rows.map((r, idx) => ({
          position: idx + 1,
          username: r.username,
          currentRankIndex: r.current_rank_index,
          currentXP: Number(r.current_xp),
          battlesWon: r.battles_won,
          territoriesClaimed: r.territories_claimed,
        })),
      });
    })
  );

  router.get(
    '/',
    requireAuth,
    asyncHandler(async (req, res) => {
      const result = await db.query(
        `SELECT current_rank_index, current_xp, battles_won, territories_claimed, updated_at
         FROM player_progression WHERE user_id = $1 LIMIT 1`,
        [req.user.id]
      );
      if (result.rows.length === 0) {
        return res.json({
          progression: { currentRankIndex: 0, currentXP: 0, battlesWon: 0, territoriesClaimed: 0 },
        });
      }
      res.json({ progression: mapProgressionRow(result.rows[0]) });
    })
  );

  router.put(
    '/',
    requireAuth,
    asyncHandler(async (req, res) => {
      const data = progressionSchema.parse(req.body);
      const result = await db.query(
        `INSERT INTO player_progression (user_id, current_rank_index, current_xp, battles_won, territories_claimed, updated_at)
         VALUES ($1, $2, $3, $4, $5, NOW())
         ON CONFLICT (user_id) DO UPDATE SET
           current_rank_index = EXCLUDED.current_rank_index,
           current_xp = EXCLUDED.current_xp,
           battles_won = EXCLUDED.battles_won,
           territories_claimed = EXCLUDED.territories_claimed,
           updated_at = NOW()
         RETURNING current_rank_index, current_xp, battles_won, territories_claimed, updated_at`,
        [req.user.id, data.currentRankIndex, data.currentXP, data.battlesWon, data.territoriesClaimed]
      );
      res.json({ progression: mapProgressionRow(result.rows[0]) });
    })
  );

  return router;
}
