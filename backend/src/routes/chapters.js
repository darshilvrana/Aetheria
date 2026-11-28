import { Router } from 'express';
import { z } from 'zod';
import { optionalAuth, requireAdmin, requireAuth } from '../middleware/auth.js';
import { asyncHandler } from '../middleware/errorHandler.js';
import { createChapterService } from '../services/chapterService.js';

const chapterPayloadSchema = z.object({
  id: z.number().int().positive().optional(),
  slug: z.string().trim().min(2).max(120).optional(),
  arcId: z.string().trim().min(2),
  arcTitle: z.string().trim().optional(),
  chapterLabel: z.string().trim().min(2).max(60).optional(),
  title: z.string().trim().min(3).max(200),
  subtitle: z.string().trim().min(3).max(240),
  year: z.string().trim().max(40).optional(),
  eraId: z.string().trim().max(40).optional(),
  protagonistLevel: z.number().int().min(0).max(999).optional(),
  status: z.enum(['planned', 'drafted', 'reviewed', 'published']).default('drafted'),
  canonStatus: z.string().trim().max(120).optional(),
  releaseDate: z.string().trim().max(60).optional(),
  summary: z.string().trim().min(10).max(2000),
  content: z.array(z.string()).min(1),
  continentIds: z.array(z.string()).optional(),
  kingdomIds: z.array(z.string()).optional(),
  characterIds: z.array(z.string()).optional(),
  runeIds: z.array(z.string()).optional(),
  warIds: z.array(z.string()).optional(),
  frontlineIds: z.array(z.string()).optional(),
  artifactNames: z.array(z.string()).optional(),
  precedingEventIds: z.array(z.string()).optional(),
});

export function createChaptersRouter(db) {
  const router = Router();
  const chapterService = createChapterService(db);

  router.get(
    '/overview',
    asyncHandler(async (_req, res) => {
      const overview = await chapterService.getNovelOverview();
      res.json(overview);
    })
  );

  router.get(
    '/',
    optionalAuth,
    asyncHandler(async (req, res) => {
      const isAdmin = req.user?.role === 'admin';
      const result = await chapterService.listChapters({
        page: req.query.page,
        limit: req.query.limit,
        arcId: req.query.arcId,
        search: req.query.search,
        status: req.query.status || (isAdmin ? 'all' : 'published'),
        includeAllStatuses: isAdmin,
      });
      res.json(result);
    })
  );

  router.get(
    '/:idOrSlug',
    optionalAuth,
    asyncHandler(async (req, res) => {
      const isAdmin = req.user?.role === 'admin';
      const data = await chapterService.getChapterByIdOrSlug(req.params.idOrSlug, {
        includeUnpublished: isAdmin,
      });
      res.json(data);
    })
  );

  router.post(
    '/',
    requireAuth,
    requireAdmin,
    asyncHandler(async (req, res) => {
      const payload = chapterPayloadSchema.parse(req.body);
      const created = await chapterService.createOrUpdateChapter(payload, null);
      res.status(201).json({ chapter: created });
    })
  );

  router.put(
    '/:id',
    requireAuth,
    requireAdmin,
    asyncHandler(async (req, res) => {
      const payload = chapterPayloadSchema.parse(req.body);
      const updated = await chapterService.createOrUpdateChapter(payload, Number(req.params.id));
      res.json({ chapter: updated });
    })
  );

  router.delete(
    '/:id',
    requireAuth,
    requireAdmin,
    asyncHandler(async (req, res) => {
      const out = await chapterService.deleteChapter(req.params.id);
      res.json(out);
    })
  );

  return router;
}
