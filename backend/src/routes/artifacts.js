import { Router } from 'express';
import { asyncHandler, HttpError } from '../middleware/errorHandler.js';

export function createArtifactsRouter(pool) {
  const router = Router();

  router.get(
    '/',
    asyncHandler(async (req, res) => {
      const {
        tier = '',
        category = '',
        continent = '',
        kingdom = '',
        rune = '',
        creator = '',
        owner = '',
        era = '',
        armory = '',
        status = '',
        search = '',
        sort = 'power-desc',
        page = '1',
        limit = '60',
      } = req.query;

      const parsedPage = Math.max(1, Number.parseInt(String(page), 10) || 1);
      const parsedLimit = Math.min(600, Math.max(1, Number.parseInt(String(limit), 10) || 60));

      const conditions = [];
      const params = [];

      if (tier) {
        params.push(String(tier));
        conditions.push(`tier_id = $${params.length}`);
      }
      if (era) {
        params.push(String(era));
        conditions.push(`creation_era_id = $${params.length}`);
      }
      if (armory) {
        params.push(String(armory));
        conditions.push(`payload->>'armoryId' = $${params.length}`);
      }
      if (status) {
        params.push(String(status));
        conditions.push(`condition_status = $${params.length}`);
      }
      if (creator) {
        params.push(String(creator));
        conditions.push(`payload->>'creator' = $${params.length}`);
      }
      if (owner) {
        params.push(String(owner));
        conditions.push(
          `(current_owner_id = $${params.length} OR original_owner_id = $${params.length} OR payload->>'currentOwnerName' = $${params.length})`
        );
      }
      if (category) {
        params.push(JSON.stringify([String(category)]));
        conditions.push(`categories @> $${params.length}::jsonb`);
      }
      if (continent) {
        params.push(JSON.stringify([String(continent)]));
        conditions.push(`associated_continent_ids @> $${params.length}::jsonb`);
      }
      if (kingdom) {
        params.push(JSON.stringify([String(kingdom)]));
        conditions.push(`associated_kingdom_ids @> $${params.length}::jsonb`);
      }
      if (rune) {
        params.push(JSON.stringify([String(rune)]));
        conditions.push(`rune_ids @> $${params.length}::jsonb`);
      }
      if (String(search).trim()) {
        params.push(`%${String(search).trim()}%`);
        const idx = params.length;
        conditions.push(
          `(name ILIKE $${idx} OR COALESCE(alternate_name,'') ILIKE $${idx} OR payload->>'creator' ILIKE $${idx} OR payload->>'currentOwnerName' ILIKE $${idx} OR payload->>'origin' ILIKE $${idx})`
        );
      }

      const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
      let orderClause = 'ORDER BY power_level DESC, name ASC';
      if (sort === 'power-asc') orderClause = 'ORDER BY power_level ASC, name ASC';
      else if (sort === 'tier-asc') orderClause = 'ORDER BY tier_number ASC, power_level ASC';
      else if (sort === 'name-asc') orderClause = 'ORDER BY name ASC';

      const countRes = await pool.query(`SELECT COUNT(*)::int AS total FROM artifacts ${whereClause}`, params);
      const total = countRes.rows[0]?.total || 0;

      const offset = (parsedPage - 1) * parsedLimit;
      const listParams = [...params, parsedLimit, offset];
      const rowsRes = await pool.query(
        `SELECT payload FROM artifacts ${whereClause} ${orderClause} LIMIT $${listParams.length - 1} OFFSET $${listParams.length}`,
        listParams
      );

      const tierStatsRes = await pool.query(
        `SELECT tier_id AS "tierId", COUNT(*)::int AS count FROM artifacts GROUP BY tier_id`
      );

      res.json({
        items: rowsRes.rows.map((r) => r.payload),
        tierCounts: Object.fromEntries(tierStatsRes.rows.map((r) => [r.tierId, r.count])),
        pagination: {
          page: parsedPage,
          limit: parsedLimit,
          total,
          totalPages: Math.max(1, Math.ceil(total / parsedLimit)),
        },
      });
    })
  );

  router.get(
    '/compare',
    asyncHandler(async (req, res) => {
      const ids = String(req.query.ids || '')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean)
        .slice(0, 4);
      if (ids.length === 0) {
        return res.json({ items: [] });
      }
      const { rows } = await pool.query(
        `SELECT payload FROM artifacts WHERE id = ANY($1::text[]) OR slug = ANY($1::text[]) ORDER BY power_level DESC`,
        [ids]
      );
      res.json({ items: rows.map((r) => r.payload) });
    })
  );

  router.get(
    '/:idOrSlug',
    asyncHandler(async (req, res) => {
      const key = String(req.params.idOrSlug || '');
      const { rows } = await pool.query(
        `SELECT payload FROM artifacts WHERE id = $1 OR slug = $2 LIMIT 1`,
        [key, key.toLowerCase()]
      );
      if (rows.length === 0) {
        throw new HttpError(404, `Artifact "${key}" not found in the Grand Reliquary.`);
      }
      res.json({ artifact: rows[0].payload });
    })
  );

  return router;
}
