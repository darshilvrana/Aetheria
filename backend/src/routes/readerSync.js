import { Router } from 'express';
import { z } from 'zod';
import { requireAuth } from '../middleware/auth.js';
import { asyncHandler, HttpError } from '../middleware/errorHandler.js';
import {
  DEFAULT_READER_PREFS,
  evaluateAndAwardAchievements,
} from '../services/accountService.js';

const progressSchema = z.object({
  percent: z.number().int().min(0).max(100),
  scrollY: z.number().int().min(0).max(2000000).optional(),
  paragraphIndex: z.number().int().min(0).max(50000).optional(),
  sectionId: z.string().max(120).nullable().optional(),
  sectionTitle: z.string().max(240).nullable().optional(),
  durationSeconds: z.number().int().min(0).max(600).optional(),
  clientUpdatedAt: z.number().int().positive().optional(),
  eventType: z.enum(['opened', 'read', 'heartbeat', 'leave', 'completed']).optional().default('read'),
  force: z.boolean().optional().default(false),
});

const mergeProgressSchema = z.object({
  entries: z.record(
    z.string(),
    z.object({
      percent: z.number().int().min(0).max(100),
      scrollY: z.number().int().min(0).optional(),
      paragraphIndex: z.number().int().min(0).optional(),
      sectionId: z.string().max(120).nullable().optional(),
      sectionTitle: z.string().max(240).nullable().optional(),
      updatedAt: z.number().int().optional(),
    })
  ),
});

const completeSchema = z.object({
  completed: z.boolean().default(true),
});

const bookmarkSchema = z.object({
  scrollY: z.number().int().min(0),
  percent: z.number().int().min(0).max(100),
  paragraphIndex: z.number().int().min(0).max(50000).optional(),
  sectionTitle: z.string().max(240).nullable().optional(),
});

const prefsSchema = z.object({
  fontFamily: z.enum(['serif', 'sans', 'classic', 'mono']).optional(),
  fontSizeIndex: z.number().int().min(0).max(4).optional(),
  lineSpacing: z.enum(['compact', 'relaxed', 'airy']).optional(),
  readingWidth: z.enum(['narrow', 'balanced', 'wide']).optional(),
  readingMode: z.enum(['dark', 'light']).optional(),
  readerTheme: z.enum(['void', 'obsidian', 'parchment', 'ivory']).optional(),
  backgroundColor: z.enum(['default', 'abyss', 'slate', 'sepia', 'cream']).optional(),
  textAlign: z.enum(['left', 'justify']).optional(),
  reducedMotion: z.boolean().optional(),
  showLoreLinks: z.boolean().optional(),
  sidebarSide: z.enum(['left', 'right']).optional(),
});

async function updateStreakAndStats(db, userId, { chapterId, isOpeningOnly, isCompletedNow, preserveLastRead = false, durationSeconds }) {
  await db.query(
    `INSERT INTO reading_stats (user_id) VALUES ($1) ON CONFLICT (user_id) DO NOTHING`,
    [userId]
  );

  const statsRes = await db.query(`SELECT * FROM reading_stats WHERE user_id = $1 LIMIT 1`, [userId]);
  const prev = statsRes.rows[0] || {};

  const todayStr = new Date().toISOString().slice(0, 10);
  const yesterdayStr = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
  const prevDateStr = prev.last_streak_date
    ? new Date(prev.last_streak_date).toISOString().slice(0, 10)
    : null;

  let currentStreak = Number(prev.current_streak || 0);
  let longestStreak = Number(prev.longest_streak || 0);
  let lastStreakDate = prevDateStr;

  if (!isOpeningOnly) {
    if (prevDateStr === todayStr) {
      currentStreak = Math.max(1, currentStreak);
    } else if (prevDateStr === yesterdayStr) {
      currentStreak += 1;
    } else {
      currentStreak = 1;
    }
    longestStreak = Math.max(longestStreak, currentStreak);
    lastStreakDate = todayStr;
  }

  const nextLastOpened = chapterId;
  const nextLastRead = isOpeningOnly || preserveLastRead ? (prev.last_read_chapter_id || (preserveLastRead ? chapterId : null)) : chapterId;
  const nextLastCompleted = isCompletedNow ? chapterId : prev.last_completed_chapter_id;
  const addedSeconds = Math.max(0, Number(durationSeconds || 0));

  await db.query(
    `UPDATE reading_stats
     SET last_opened_chapter_id = COALESCE($2, last_opened_chapter_id),
         last_read_chapter_id = COALESCE($3, last_read_chapter_id),
         last_completed_chapter_id = COALESCE($4, last_completed_chapter_id),
         total_reading_seconds = total_reading_seconds + $5,
         current_streak = $6,
         longest_streak = $7,
         last_streak_date = COALESCE($8::date, last_streak_date),
         updated_at = NOW()
     WHERE user_id = $1`,
    [userId, nextLastOpened, nextLastRead, nextLastCompleted, addedSeconds, currentStreak, longestStreak, lastStreakDate]
  );
}

function serializeProgressRow(row) {
  return {
    chapterId: row.chapter_id,
    percent: row.percent,
    resumePercent: row.resume_percent ?? row.percent,
    scrollY: row.scroll_y || 0,
    paragraphIndex: row.paragraph_index || 0,
    sectionId: row.section_id || null,
    sectionTitle: row.section_title || null,
    isCompleted: Boolean(row.is_completed || row.percent >= 95),
    completedAt: row.completed_at ? new Date(row.completed_at).getTime() : null,
    lastOpenedAt: row.last_opened_at ? new Date(row.last_opened_at).getTime() : null,
    lastReadAt: row.last_read_at ? new Date(row.last_read_at).getTime() : null,
    readingTimeSeconds: Number(row.reading_time_seconds || 0),
    updatedAt: new Date(row.updated_at).getTime(),
  };
}

export function createReaderSyncRouter(db) {
  const router = Router();

  router.get(
    '/progress',
    requireAuth,
    asyncHandler(async (req, res) => {
      const result = await db.query(
        `SELECT * FROM reading_progress WHERE user_id = $1 ORDER BY updated_at DESC`,
        [req.user.id]
      );
      const map = {};
      for (const row of result.rows) {
        map[row.chapter_id] = serializeProgressRow(row);
      }
      res.json({ progress: map });
    })
  );

  router.put(
    '/progress/:chapterId',
    requireAuth,
    asyncHandler(async (req, res) => {
      const chapterId = Number(req.params.chapterId);
      if (!Number.isInteger(chapterId) || chapterId <= 0) {
        throw new HttpError(400, 'Invalid chapter ID.');
      }

      const data = progressSchema.parse(req.body);
      const existingRes = await db.query(
        `SELECT * FROM reading_progress WHERE user_id = $1 AND chapter_id = $2 LIMIT 1`,
        [req.user.id, chapterId]
      );
      const existing = existingRes.rows[0] || null;
      const existingUpdatedMs = existing?.last_read_at
        ? new Date(existing.last_read_at).getTime()
        : existing?.updated_at
        ? new Date(existing.updated_at).getTime()
        : 0;

      // Conflict safety: never let stale background beacon overwrite newer cross-device sync
      const isStalePacket =
        data.clientUpdatedAt &&
        existingUpdatedMs > 0 &&
        data.clientUpdatedAt + 2000 < existingUpdatedMs &&
        !data.force;

      const isOpeningOnly = data.eventType === 'opened' && data.percent === 0 && (data.scrollY || 0) <= 30 && (data.durationSeconds || 0) === 0;
      const isCompletedNow = Boolean(existing?.is_completed) || data.eventType === 'completed' || data.percent >= 95;
      const durationToAdd = Number(data.durationSeconds || 0);

      const nextPercent = existing ? Math.max(existing.percent, data.percent) : data.percent;
      const nextResumePercent = isStalePacket
        ? existing.resume_percent ?? existing.percent
        : data.percent;
      const nextScrollY = isStalePacket
        ? existing.scroll_y
        : data.scrollY ?? existing?.scroll_y ?? 0;
      const nextParagraph = isStalePacket
        ? existing.paragraph_index
        : data.paragraphIndex ?? existing?.paragraph_index ?? 0;
      const nextSectionId = isStalePacket
        ? existing.section_id
        : data.sectionId !== undefined
        ? data.sectionId
        : existing?.section_id ?? null;
      const nextSectionTitle = isStalePacket
        ? existing.section_title
        : data.sectionTitle !== undefined
        ? data.sectionTitle
        : existing?.section_title ?? null;

      const upsertRes = await db.query(
        `INSERT INTO reading_progress (
           user_id, chapter_id, percent, resume_percent, scroll_y, paragraph_index,
           section_id, section_title, is_completed, completed_at, last_opened_at,
           last_read_at, reading_time_seconds, updated_at
         )
         VALUES (
           $1, $2, $3, $4, $5, $6,
           $7, $8, $9,
           CASE WHEN $9 THEN NOW() ELSE NULL END,
           NOW(),
           CASE WHEN $10 THEN NULL ELSE NOW() END,
           $11, NOW()
         )
         ON CONFLICT (user_id, chapter_id) DO UPDATE SET
           percent = GREATEST(reading_progress.percent, EXCLUDED.percent),
           resume_percent = CASE WHEN $12 THEN reading_progress.resume_percent ELSE EXCLUDED.resume_percent END,
           scroll_y = CASE WHEN $12 THEN reading_progress.scroll_y ELSE EXCLUDED.scroll_y END,
           paragraph_index = CASE WHEN $12 THEN reading_progress.paragraph_index ELSE EXCLUDED.paragraph_index END,
           section_id = CASE WHEN $12 THEN reading_progress.section_id ELSE EXCLUDED.section_id END,
           section_title = CASE WHEN $12 THEN reading_progress.section_title ELSE EXCLUDED.section_title END,
           is_completed = reading_progress.is_completed OR EXCLUDED.is_completed,
           completed_at = COALESCE(reading_progress.completed_at, CASE WHEN EXCLUDED.is_completed THEN NOW() ELSE NULL END),
           last_opened_at = NOW(),
           last_read_at = CASE WHEN $10 THEN reading_progress.last_read_at ELSE NOW() END,
           reading_time_seconds = reading_progress.reading_time_seconds + EXCLUDED.reading_time_seconds,
           updated_at = NOW()
         RETURNING *`,
        [
          req.user.id,
          chapterId,
          nextPercent,
          nextResumePercent,
          nextScrollY,
          nextParagraph,
          nextSectionId,
          nextSectionTitle,
          isCompletedNow,
          isOpeningOnly,
          durationToAdd,
          isStalePacket,
        ]
      );

      const row = upsertRes.rows[0];
      if (!isStalePacket) {
        await updateStreakAndStats(db, req.user.id, {
          chapterId,
          isOpeningOnly,
          isCompletedNow: !existing?.is_completed && isCompletedNow,
          durationSeconds: durationToAdd,
        });
      }

      // Record reading_history intelligently (skip ultra-noisy heartbeats unless action/completion or >5 min since last entry)
      const recentHist = await db.query(
        `SELECT id, action, recorded_at FROM reading_history
         WHERE user_id = $1 AND chapter_id = $2
         ORDER BY recorded_at DESC LIMIT 1`,
        [req.user.id, chapterId]
      );
      const lastHist = recentHist.rows[0];
      const actionLabel = isCompletedNow && !existing?.is_completed
        ? 'completed'
        : isOpeningOnly
        ? 'opened'
        : 'read';

      const elapsedMs = lastHist ? Date.now() - new Date(lastHist.recorded_at).getTime() : Infinity;
      if (!lastHist || actionLabel === 'completed' || (lastHist.action !== actionLabel && actionLabel === 'read') || elapsedMs > 3 * 60 * 1000) {
        await db.query(
          `INSERT INTO reading_history (user_id, chapter_id, action, percent, scroll_y, paragraph_index, section_title, duration_seconds)
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
          [
            req.user.id,
            chapterId,
            actionLabel,
            row.resume_percent ?? row.percent,
            row.scroll_y,
            row.paragraph_index,
            row.section_title,
            durationToAdd,
          ]
        );
      } else if (lastHist && (durationToAdd > 0 || !isStalePacket)) {
        await db.query(
          `UPDATE reading_history
           SET percent = $2, scroll_y = $3, paragraph_index = $4, section_title = $5,
               duration_seconds = duration_seconds + $6, recorded_at = NOW()
           WHERE id = $1`,
          [
            lastHist.id,
            row.resume_percent ?? row.percent,
            row.scroll_y,
            row.paragraph_index,
            row.section_title,
            durationToAdd,
          ]
        );
      }

      let newlyUnlocked = [];
      if (isCompletedNow || durationToAdd >= 20) {
        const evalRes = await evaluateAndAwardAchievements(db, req.user.id);
        newlyUnlocked = evalRes.newlyUnlocked;
      }

      res.json({
        ...serializeProgressRow(row),
        staleIgnored: Boolean(isStalePacket),
        newlyUnlockedAchievements: newlyUnlocked,
      });
    })
  );

  router.post(
    '/progress/:chapterId/complete',
    requireAuth,
    asyncHandler(async (req, res) => {
      const chapterId = Number(req.params.chapterId);
      const { completed } = completeSchema.parse(req.body);
      const chapRes = await db.query(`SELECT id, title FROM chapters WHERE id = $1 LIMIT 1`, [chapterId]);
      if (chapRes.rows.length === 0) {
        throw new HttpError(404, 'Chapter not found.');
      }

      const upsertRes = await db.query(
        `INSERT INTO reading_progress (
           user_id, chapter_id, percent, resume_percent, is_completed, completed_at, last_read_at, updated_at
         )
         VALUES ($1, $2, $3, $3, $4, CASE WHEN $4 THEN NOW() ELSE NULL END, NOW(), NOW())
         ON CONFLICT (user_id, chapter_id) DO UPDATE SET
           percent = CASE WHEN $4 THEN 100 ELSE LEAST(reading_progress.percent, 90) END,
           resume_percent = CASE WHEN $4 THEN 100 ELSE LEAST(reading_progress.resume_percent, 90) END,
           is_completed = $4,
           completed_at = CASE WHEN $4 THEN COALESCE(reading_progress.completed_at, NOW()) ELSE NULL END,
           last_read_at = NOW(),
           updated_at = NOW()
         RETURNING *`,
        [req.user.id, chapterId, completed ? 100 : 0, completed]
      );

      await updateStreakAndStats(db, req.user.id, {
        chapterId,
        isOpeningOnly: false,
        isCompletedNow: completed,
        preserveLastRead: true,
        durationSeconds: 0,
      });

      if (completed) {
        await db.query(
          `INSERT INTO reading_history (user_id, chapter_id, action, percent, scroll_y, paragraph_index)
           VALUES ($1, $2, 'completed', 100, $3, $4)`,
          [req.user.id, chapterId, upsertRes.rows[0].scroll_y || 0, upsertRes.rows[0].paragraph_index || 0]
        );
      }

      const { newlyUnlocked } = await evaluateAndAwardAchievements(db, req.user.id);

      res.json({
        progress: serializeProgressRow(upsertRes.rows[0]),
        newlyUnlockedAchievements: newlyUnlocked,
      });
    })
  );

  router.post(
    '/progress/merge',
    requireAuth,
    asyncHandler(async (req, res) => {
      const { entries } = mergeProgressSchema.parse(req.body);
      let latestReadId = null;
      let latestReadTime = 0;

      for (const [rawId, entry] of Object.entries(entries)) {
        const chapterId = Number(rawId);
        if (!Number.isInteger(chapterId) || chapterId <= 0) continue;
        const isComp = entry.percent >= 95;
        await db.query(
          `INSERT INTO reading_progress (
             user_id, chapter_id, percent, resume_percent, scroll_y, paragraph_index,
             section_id, section_title, is_completed, completed_at, last_read_at, updated_at
           )
           SELECT $1, id, $3, $3, $4, $5, $6, $7, $8, CASE WHEN $8 THEN NOW() ELSE NULL END, NOW(), NOW()
           FROM chapters WHERE id = $2
           ON CONFLICT (user_id, chapter_id) DO UPDATE SET
             percent = GREATEST(reading_progress.percent, EXCLUDED.percent),
             resume_percent = CASE
               WHEN reading_progress.last_read_at IS NULL THEN EXCLUDED.resume_percent
               ELSE reading_progress.resume_percent
             END,
             scroll_y = CASE
               WHEN reading_progress.scroll_y = 0 THEN EXCLUDED.scroll_y
               ELSE reading_progress.scroll_y
             END,
             is_completed = reading_progress.is_completed OR EXCLUDED.is_completed,
             completed_at = COALESCE(reading_progress.completed_at, EXCLUDED.completed_at),
             last_read_at = COALESCE(reading_progress.last_read_at, NOW()),
             updated_at = NOW()`,
          [
            req.user.id,
            chapterId,
            entry.percent,
            entry.scrollY || 0,
            entry.paragraphIndex || 0,
            entry.sectionId || null,
            entry.sectionTitle || null,
            isComp,
          ]
        );

        const ts = entry.updatedAt || Date.now();
        if (ts >= latestReadTime) {
          latestReadTime = ts;
          latestReadId = chapterId;
        }
      }

      if (latestReadId) {
        await updateStreakAndStats(db, req.user.id, {
          chapterId: latestReadId,
          isOpeningOnly: false,
          isCompletedNow: false,
          durationSeconds: 0,
        });
      }

      await evaluateAndAwardAchievements(db, req.user.id);

      const result = await db.query(
        `SELECT * FROM reading_progress WHERE user_id = $1`,
        [req.user.id]
      );
      const map = {};
      for (const row of result.rows) {
        map[row.chapter_id] = serializeProgressRow(row);
      }
      res.json({ progress: map });
    })
  );

  router.get(
    '/reading/continue',
    requireAuth,
    asyncHandler(async (req, res) => {
      const [statsRes, progressRes] = await Promise.all([
        db.query(`SELECT * FROM reading_stats WHERE user_id = $1 LIMIT 1`, [req.user.id]),
        db.query(
          `SELECT rp.*, c.title, c.chapter_label, c.subtitle, c.arc_title, c.word_count, c.read_time
           FROM reading_progress rp
           JOIN chapters c ON c.id = rp.chapter_id
           WHERE rp.user_id = $1
           ORDER BY COALESCE(rp.last_read_at, rp.updated_at) DESC`,
          [req.user.id]
        ),
      ]);

      const stats = statsRes.rows[0] || {};
      const byChapter = new Map(progressRes.rows.map((r) => [r.chapter_id, r]));

      const pickEntry = (id) => {
        const row = id ? byChapter.get(id) : null;
        if (!row) return null;
        return {
          ...serializeProgressRow(row),
          title: row.title,
          chapterLabel: row.chapter_label,
          subtitle: row.subtitle,
          arcTitle: row.arc_title,
          wordCount: row.word_count,
          readTime: row.read_time,
        };
      };

      const lastRead = pickEntry(stats.last_read_chapter_id) || (progressRes.rows[0] ? pickEntry(progressRes.rows[0].chapter_id) : null);
      const lastOpened = pickEntry(stats.last_opened_chapter_id);
      const lastCompleted = pickEntry(stats.last_completed_chapter_id);

      // Prefer resuming an actively in-progress chapter, or next unread chapter if lastRead is completed
      let primaryResume = lastRead || lastOpened;
      if (primaryResume?.isCompleted) {
        const nextChapRes = await db.query(
          `SELECT id, title, chapter_label, subtitle, arc_title, word_count, read_time
           FROM chapters WHERE id = $1 AND status = 'published' LIMIT 1`,
          [primaryResume.chapterId + 1]
        );
        if (nextChapRes.rows.length > 0) {
          const nxt = nextChapRes.rows[0];
          primaryResume = {
            chapterId: nxt.id,
            percent: 0,
            resumePercent: 0,
            scrollY: 0,
            paragraphIndex: 0,
            sectionId: null,
            sectionTitle: null,
            isCompleted: false,
            isNextAfterCompleted: true,
            title: nxt.title,
            chapterLabel: nxt.chapter_label,
            subtitle: nxt.subtitle,
            arcTitle: nxt.arc_title,
            wordCount: nxt.word_count,
            readTime: nxt.read_time,
          };
        }
      }

      res.json({
        continueReading: primaryResume,
        lastReadChapter: lastRead,
        lastOpenedChapter: lastOpened,
        lastCompletedChapter: lastCompleted,
        streak: {
          currentStreak: Number(stats.current_streak || 0),
          longestStreak: Number(stats.longest_streak || 0),
          totalReadingSeconds: Number(stats.total_reading_seconds || 0),
        },
      });
    })
  );

  router.get(
    '/reading/history',
    requireAuth,
    asyncHandler(async (req, res) => {
      const result = await db.query(
        `SELECT rh.id, rh.chapter_id, rh.action, rh.percent, rh.scroll_y, rh.paragraph_index,
                rh.section_title, rh.duration_seconds, rh.recorded_at,
                c.title, c.chapter_label, c.arc_title, c.subtitle
         FROM reading_history rh
         JOIN chapters c ON c.id = rh.chapter_id
         WHERE rh.user_id = $1
         ORDER BY rh.recorded_at DESC
         LIMIT 80`,
        [req.user.id]
      );
      res.json({
        history: result.rows.map((r) => ({
          id: r.id,
          chapterId: r.chapter_id,
          chapterLabel: r.chapter_label,
          title: r.title,
          arcTitle: r.arc_title,
          subtitle: r.subtitle,
          action: r.action,
          percent: r.percent,
          scrollY: r.scroll_y,
          paragraphIndex: r.paragraph_index,
          sectionTitle: r.section_title,
          durationSeconds: r.duration_seconds,
          recordedAt: r.recorded_at,
        })),
      });
    })
  );

  router.get(
    '/reading/preferences',
    requireAuth,
    asyncHandler(async (req, res) => {
      const result = await db.query(
        `SELECT preferences, updated_at FROM reading_preferences WHERE user_id = $1 LIMIT 1`,
        [req.user.id]
      );
      const prefs = result.rows[0]?.preferences || {};
      res.json({
        preferences: { ...DEFAULT_READER_PREFS, ...prefs },
        updatedAt: result.rows[0]?.updated_at || null,
      });
    })
  );

  router.put(
    '/reading/preferences',
    requireAuth,
    asyncHandler(async (req, res) => {
      const incoming = prefsSchema.parse(req.body);
      const existingRes = await db.query(
        `SELECT preferences FROM reading_preferences WHERE user_id = $1 LIMIT 1`,
        [req.user.id]
      );
      const merged = {
        ...DEFAULT_READER_PREFS,
        ...(existingRes.rows[0]?.preferences || {}),
        ...incoming,
      };
      const up = await db.query(
        `INSERT INTO reading_preferences (user_id, preferences, updated_at)
         VALUES ($1, $2::jsonb, NOW())
         ON CONFLICT (user_id) DO UPDATE SET
           preferences = EXCLUDED.preferences,
           updated_at = NOW()
         RETURNING preferences, updated_at`,
        [req.user.id, JSON.stringify(merged)]
      );
      res.json({
        preferences: up.rows[0].preferences,
        updatedAt: up.rows[0].updated_at,
      });
    })
  );

  router.get(
    '/bookmarks',
    requireAuth,
    asyncHandler(async (req, res) => {
      const result = await db.query(
        `SELECT chapter_id, scroll_y, percent, section_title, saved_at
         FROM bookmarks WHERE user_id = $1 ORDER BY saved_at DESC`,
        [req.user.id]
      );
      const map = {};
      for (const row of result.rows) {
        map[row.chapter_id] = {
          chapterId: row.chapter_id,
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
      await evaluateAndAwardAchievements(db, req.user.id);
      res.json({
        bookmark: {
          chapterId: row.chapter_id,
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
