import { Router } from 'express';
import bcrypt from 'bcryptjs';
import { z } from 'zod';
import { AUTH_COOKIE_NAME, requireAuth } from '../middleware/auth.js';
import { asyncHandler, HttpError } from '../middleware/errorHandler.js';
import {
  ACHIEVEMENTS_CATALOG,
  computeReaderMetrics,
  createNotification,
  DEFAULT_READER_PREFS,
  dispatchAuthEmail,
  evaluateAndAwardAchievements,
  generateRandomToken,
  generateRecoveryCode,
  hashToken,
  serializeUser,
} from '../services/accountService.js';

const USER_SELECT_COLS = `
  id, username, display_name, email, role, email_verified, email_verified_at,
  avatar_url, bio, country, preferred_language, privacy_settings,
  notification_preferences, recovery_code_hash, last_login_at, created_at
`;

const profileUpdateSchema = z.object({
  username: z
    .string()
    .trim()
    .min(3)
    .max(32)
    .regex(/^[a-zA-Z0-9_-]+$/)
    .optional(),
  displayName: z.string().trim().min(2).max(48).optional(),
  bio: z.string().trim().max(500).optional(),
  country: z.string().trim().max(80).optional(),
  preferredLanguage: z.string().trim().max(48).optional(),
  avatarUrl: z
    .string()
    .trim()
    .max(500000)
    .nullable()
    .optional()
    .refine(
      (v) =>
        v === undefined ||
        v === null ||
        v === '' ||
        v.startsWith('preset:') ||
        v.startsWith('https://') ||
        v.startsWith('data:image/'),
      'Avatar must be an archive preset, HTTPS URL, or safe image upload.'
    ),
});

const changePasswordSchema = z.object({
  currentPassword: z.string().min(1, 'Current password is required.'),
  newPassword: z.string().min(8, 'New password must be at least 8 characters.').max(128),
});

const changeEmailSchema = z.object({
  currentPassword: z.string().min(1, 'Current password is required.'),
  newEmail: z.string().trim().email('Please provide a valid email address.'),
});

const privacySchema = z.object({
  profilePublic: z.boolean().optional(),
  showReadingActivity: z.boolean().optional(),
  showStreak: z.boolean().optional(),
});

const notifPrefsSchema = z.object({
  newChapters: z.boolean().optional(),
  bookmarkUpdates: z.boolean().optional(),
  readingMilestones: z.boolean().optional(),
  securityAlerts: z.boolean().optional(),
  announcements: z.boolean().optional(),
});

const libraryItemSchema = z.object({
  itemType: z.enum(['character', 'kingdom', 'artifact', 'lore', 'chapter']),
  itemId: z.string().trim().min(1).max(160),
  title: z.string().trim().min(1).max(200),
  subtitle: z.string().trim().max(240).optional().default(''),
  href: z.string().trim().min(1).max(240),
  meta: z.record(z.unknown()).optional().default({}),
});

const deleteAccountSchema = z.object({
  currentPassword: z.string().min(1, 'Current password is required.'),
  confirmation: z.literal('DELETE', {
    errorMap: () => ({ message: 'Type DELETE to permanently confirm account deletion.' }),
  }),
});

export function createAccountRouter(db) {
  const router = Router();
  router.use(requireAuth);

  router.get(
    '/dashboard',
    asyncHandler(async (req, res) => {
      const userId = req.user.id;
      const userRes = await db.query(
        `SELECT ${USER_SELECT_COLS} FROM users WHERE id = $1 LIMIT 1`,
        [userId]
      );
      if (userRes.rows.length === 0) {
        throw new HttpError(404, 'User account not found.');
      }
      const user = serializeUser(userRes.rows[0]);

      const { metrics } = await evaluateAndAwardAchievements(db, userId);

      const [
        progressRes,
        statsRes,
        bookmarksRes,
        historyRes,
        libraryRes,
        prefsRes,
        achievementsRes,
        notificationsRes,
        sessionsRes,
        progressionRes,
        chaptersOverviewRes,
      ] = await Promise.all([
        db.query(
          `SELECT rp.*, c.title, c.chapter_label, c.subtitle, c.arc_title, c.word_count, c.read_time
           FROM reading_progress rp
           JOIN chapters c ON c.id = rp.chapter_id
           WHERE rp.user_id = $1
           ORDER BY COALESCE(rp.last_read_at, rp.updated_at) DESC`,
          [userId]
        ),
        db.query(`SELECT * FROM reading_stats WHERE user_id = $1 LIMIT 1`, [userId]),
        db.query(
          `SELECT b.chapter_id, b.scroll_y, b.percent, b.section_title, b.saved_at,
                  c.title, c.chapter_label, c.arc_title
           FROM bookmarks b
           LEFT JOIN chapters c ON c.id = b.chapter_id
           WHERE b.user_id = $1
           ORDER BY b.saved_at DESC`,
          [userId]
        ),
        db.query(
          `SELECT rh.id, rh.chapter_id, rh.action, rh.percent, rh.scroll_y, rh.paragraph_index,
                  rh.section_title, rh.duration_seconds, rh.recorded_at,
                  c.title, c.chapter_label, c.arc_title
           FROM reading_history rh
           JOIN chapters c ON c.id = rh.chapter_id
           WHERE rh.user_id = $1
           ORDER BY rh.recorded_at DESC
           LIMIT 40`,
          [userId]
        ),
        db.query(
          `SELECT item_type, item_id, title, subtitle, href, meta, saved_at
           FROM personal_library_items WHERE user_id = $1 ORDER BY saved_at DESC`,
          [userId]
        ),
        db.query(`SELECT preferences FROM reading_preferences WHERE user_id = $1 LIMIT 1`, [userId]),
        db.query(
          `SELECT achievement_id, unlocked_at FROM user_achievements WHERE user_id = $1`,
          [userId]
        ),
        db.query(
          `SELECT id, category, title, message, href, is_read, created_at
           FROM user_notifications WHERE user_id = $1 ORDER BY created_at DESC LIMIT 40`,
          [userId]
        ),
        db.query(
          `SELECT id, device_label, ip_address, remember_me, last_active_at, created_at, expires_at
           FROM user_sessions
           WHERE user_id = $1 AND revoked_at IS NULL AND expires_at > NOW()
           ORDER BY last_active_at DESC`,
          [userId]
        ),
        db.query(
          `SELECT current_rank_index, current_xp, battles_won, territories_claimed
           FROM player_progression WHERE user_id = $1 LIMIT 1`,
          [userId]
        ),
        db.query(`SELECT COUNT(*)::int AS published_count FROM chapters WHERE status = 'published'`),
      ]);

      const statsRow = statsRes.rows[0] || {};
      const byChapter = new Map(progressRes.rows.map((r) => [r.chapter_id, r]));

      const mapChapSummary = (r) =>
        r
          ? {
              chapterId: r.chapter_id,
              chapterLabel: r.chapter_label,
              title: r.title,
              subtitle: r.subtitle,
              arcTitle: r.arc_title,
              percent: r.percent,
              resumePercent: r.resume_percent ?? r.percent,
              scrollY: r.scroll_y || 0,
              paragraphIndex: r.paragraph_index || 0,
              sectionId: r.section_id || null,
              sectionTitle: r.section_title || null,
              isCompleted: Boolean(r.is_completed || r.percent >= 95),
              readingTimeSeconds: Number(r.reading_time_seconds || 0),
              wordCount: r.word_count,
              readTime: r.read_time,
              lastOpenedAt: r.last_opened_at,
              lastReadAt: r.last_read_at,
              completedAt: r.completed_at,
              updatedAt: r.updated_at,
            }
          : null;

      const lastReadChapter =
        mapChapSummary(byChapter.get(statsRow.last_read_chapter_id)) ||
        mapChapSummary(progressRes.rows[0]);
      const lastOpenedChapter = mapChapSummary(byChapter.get(statsRow.last_opened_chapter_id));
      const lastCompletedChapter = mapChapSummary(byChapter.get(statsRow.last_completed_chapter_id));

      let continueReading = lastReadChapter || lastOpenedChapter;
      if (continueReading?.isCompleted) {
        const nextChap = await db.query(
          `SELECT id, title, chapter_label, subtitle, arc_title, word_count, read_time
           FROM chapters WHERE id = $1 AND status = 'published' LIMIT 1`,
          [continueReading.chapterId + 1]
        );
        if (nextChap.rows.length > 0) {
          const n = nextChap.rows[0];
          continueReading = {
            chapterId: n.id,
            chapterLabel: n.chapter_label,
            title: n.title,
            subtitle: n.subtitle,
            arcTitle: n.arc_title,
            percent: 0,
            resumePercent: 0,
            scrollY: 0,
            paragraphIndex: 0,
            sectionId: null,
            sectionTitle: null,
            isCompleted: false,
            isNextAfterCompleted: true,
            wordCount: n.word_count,
            readTime: n.read_time,
          };
        }
      }

      const unlockedMap = new Map(
        achievementsRes.rows.map((a) => [a.achievement_id, a.unlocked_at])
      );
      const achievements = ACHIEVEMENTS_CATALOG.map((ach) => ({
        ...ach,
        unlocked: unlockedMap.has(ach.id),
        unlockedAt: unlockedMap.get(ach.id) || null,
        currentValue: Number(metrics[ach.metric] || 0),
      }));

      const publishedChaptersTotal = Number(chaptersOverviewRes.rows[0]?.published_count || 110);
      const overallProgressPercent =
        publishedChaptersTotal > 0
          ? Math.min(100, Math.round((metrics.completedChapters / publishedChaptersTotal) * 100))
          : 0;

      const progRow = progressionRes.rows[0] || {
        current_rank_index: 0,
        current_xp: 0,
        battles_won: 0,
        territories_claimed: 0,
      };

      res.json({
        user,
        continueReading,
        lastReadChapter,
        lastOpenedChapter,
        lastCompletedChapter,
        stats: {
          ...metrics,
          publishedChaptersTotal,
          overallProgressPercent,
        },
        progressList: progressRes.rows.map(mapChapSummary),
        bookmarks: bookmarksRes.rows.map((b) => ({
          chapterId: b.chapter_id,
          chapterLabel: b.chapter_label,
          title: b.title,
          arcTitle: b.arc_title,
          scrollY: b.scroll_y,
          percent: b.percent,
          sectionTitle: b.section_title,
          savedAt: b.saved_at,
        })),
        history: historyRes.rows.map((h) => ({
          id: h.id,
          chapterId: h.chapter_id,
          chapterLabel: h.chapter_label,
          title: h.title,
          arcTitle: h.arc_title,
          action: h.action,
          percent: h.percent,
          scrollY: h.scroll_y,
          paragraphIndex: h.paragraph_index,
          sectionTitle: h.section_title,
          durationSeconds: h.duration_seconds,
          recordedAt: h.recorded_at,
        })),
        libraryItems: libraryRes.rows.map((it) => ({
          itemType: it.item_type,
          itemId: it.item_id,
          title: it.title,
          subtitle: it.subtitle,
          href: it.href,
          meta: it.meta || {},
          savedAt: it.saved_at,
        })),
        preferences: { ...DEFAULT_READER_PREFS, ...(prefsRes.rows[0]?.preferences || {}) },
        achievements,
        notifications: notificationsRes.rows.map((n) => ({
          id: n.id,
          category: n.category,
          title: n.title,
          message: n.message,
          href: n.href,
          isRead: n.is_read,
          createdAt: n.created_at,
        })),
        sessions: sessionsRes.rows.map((s) => ({
          id: s.id,
          deviceLabel: s.device_label,
          ipAddress: s.ip_address,
          rememberMe: s.remember_me,
          lastActiveAt: s.last_active_at,
          createdAt: s.created_at,
          expiresAt: s.expires_at,
          isCurrent: s.id === req.user.sessionId,
        })),
        progression: {
          currentRankIndex: progRow.current_rank_index,
          currentXP: Number(progRow.current_xp),
          battlesWon: progRow.battles_won,
          territoriesClaimed: progRow.territories_claimed,
        },
      });
    })
  );

  router.put(
    '/profile',
    asyncHandler(async (req, res) => {
      const data = profileUpdateSchema.parse(req.body);
      if (data.username) {
        const collision = await db.query(
          `SELECT id FROM users WHERE LOWER(username) = LOWER($1) AND id <> $2 LIMIT 1`,
          [data.username, req.user.id]
        );
        if (collision.rows.length > 0) {
          throw new HttpError(409, 'That username is already taken.');
        }
      }

      const curRes = await db.query(
        `SELECT username, display_name, bio, country, preferred_language, avatar_url
         FROM users WHERE id = $1 LIMIT 1`,
        [req.user.id]
      );
      if (curRes.rows.length === 0) throw new HttpError(404, 'Account not found.');
      const cur = curRes.rows[0];

      const upRes = await db.query(
        `UPDATE users
         SET username = $2,
             display_name = $3,
             bio = $4,
             country = $5,
             preferred_language = $6,
             avatar_url = $7,
             updated_at = NOW()
         WHERE id = $1
         RETURNING ${USER_SELECT_COLS}`,
        [
          req.user.id,
          data.username ?? cur.username,
          data.displayName ?? cur.display_name ?? cur.username,
          data.bio !== undefined ? data.bio : cur.bio,
          data.country !== undefined ? data.country : cur.country,
          data.preferredLanguage !== undefined ? data.preferredLanguage : cur.preferred_language,
          data.avatarUrl !== undefined ? (data.avatarUrl || null) : cur.avatar_url,
        ]
      );

      res.json({ user: serializeUser(upRes.rows[0]) });
    })
  );

  router.put(
    '/password',
    asyncHandler(async (req, res) => {
      const data = changePasswordSchema.parse(req.body);
      const userRes = await db.query(`SELECT id, password_hash FROM users WHERE id = $1 LIMIT 1`, [
        req.user.id,
      ]);
      if (userRes.rows.length === 0) throw new HttpError(404, 'Account not found.');

      const valid = await bcrypt.compare(data.currentPassword, userRes.rows[0].password_hash);
      if (!valid) {
        throw new HttpError(401, 'Current password is incorrect.');
      }

      const newHash = await bcrypt.hash(data.newPassword, 10);
      await db.query(`UPDATE users SET password_hash = $1, updated_at = NOW() WHERE id = $2`, [
        newHash,
        req.user.id,
      ]);

      // Invalidate all other device sessions for security
      if (req.user.sessionId) {
        await db.query(
          `UPDATE user_sessions SET revoked_at = NOW()
           WHERE user_id = $1 AND id <> $2 AND revoked_at IS NULL`,
          [req.user.id, req.user.sessionId]
        );
      }

      await createNotification(db, req.user.id, {
        category: 'security',
        title: 'Password Updated',
        message: 'Your account password was changed and other sessions were signed out.',
        href: '/dashboard?tab=settings',
      });

      res.json({ ok: true, message: 'Password updated successfully.' });
    })
  );

  router.post(
    '/recovery-code',
    asyncHandler(async (req, res) => {
      const { currentPassword } = z.object({ currentPassword: z.string().min(1) }).parse(req.body);
      const userRes = await db.query(`SELECT password_hash FROM users WHERE id = $1 LIMIT 1`, [
        req.user.id,
      ]);
      if (userRes.rows.length === 0) throw new HttpError(404, 'Account not found.');
      const valid = await bcrypt.compare(currentPassword, userRes.rows[0].password_hash);
      if (!valid) throw new HttpError(401, 'Current password is incorrect.');

      const rawCode = generateRecoveryCode();
      const codeHash = await bcrypt.hash(rawCode, 10);
      await db.query(`UPDATE users SET recovery_code_hash = $1, updated_at = NOW() WHERE id = $2`, [
        codeHash,
        req.user.id,
      ]);

      await createNotification(db, req.user.id, {
        category: 'security',
        title: 'Recovery Seal Regenerated',
        message: 'A new one-time Chronicle Recovery Seal Code replaced your previous backup seal.',
        href: '/dashboard?tab=settings',
      });

      res.json({ ok: true, recoveryCode: rawCode });
    })
  );

  router.put(
    '/email',
    asyncHandler(async (req, res) => {
      const data = changeEmailSchema.parse(req.body);
      const userRes = await db.query(
        `SELECT ${USER_SELECT_COLS}, password_hash FROM users WHERE id = $1 LIMIT 1`,
        [req.user.id]
      );
      if (userRes.rows.length === 0) throw new HttpError(404, 'Account not found.');

      const valid = await bcrypt.compare(data.currentPassword, userRes.rows[0].password_hash);
      if (!valid) throw new HttpError(401, 'Current password is incorrect.');

      const nextEmail = data.newEmail.toLowerCase();
      const collision = await db.query(
        `SELECT id FROM users WHERE LOWER(email) = LOWER($1) AND id <> $2 LIMIT 1`,
        [nextEmail, req.user.id]
      );
      if (collision.rows.length > 0) {
        throw new HttpError(409, 'Email address is already registered to another account.');
      }

      const rawToken = generateRandomToken(24);
      const tokenHash = hashToken(rawToken);
      const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();

      await db.query(
        `UPDATE users SET email = $1, email_verified = FALSE, email_verified_at = NULL, updated_at = NOW()
         WHERE id = $2`,
        [nextEmail, req.user.id]
      );
      await db.query(
        `INSERT INTO auth_tokens (user_id, token_type, token_hash, pending_email, expires_at)
         VALUES ($1, 'email_verify', $2, $3, $4)`,
        [req.user.id, tokenHash, nextEmail, expiresAt]
      );

      const frontendBase = (process.env.FRONTEND_URL || 'http://localhost:5173')
        .split(',')[0]
        .trim()
        .replace(/\/+$/, '');
      const dispatch = await dispatchAuthEmail({
        to: nextEmail,
        subject: 'Verify Your New Aetheria Email Address',
        text: `Verify your updated email: ${frontendBase}/verify-email?token=${encodeURIComponent(rawToken)}`,
        html: `<p>Verify your updated Aetheria email: <a href="${frontendBase}/verify-email?token=${encodeURIComponent(rawToken)}">Verify Email</a></p>`,
      });

      await createNotification(db, req.user.id, {
        category: 'security',
        title: 'Email Address Updated',
        message: `Primary email changed to ${nextEmail}. Verification required.`,
        href: '/dashboard?tab=settings',
      });

      const refreshed = await db.query(
        `SELECT ${USER_SELECT_COLS} FROM users WHERE id = $1 LIMIT 1`,
        [req.user.id]
      );

      res.json({
        ok: true,
        user: serializeUser(refreshed.rows[0]),
        verificationToken: dispatch.deliveredVia === 'email' ? undefined : rawToken,
      });
    })
  );

  router.put(
    '/preferences/privacy',
    asyncHandler(async (req, res) => {
      const incoming = privacySchema.parse(req.body);
      const cur = await db.query(`SELECT privacy_settings FROM users WHERE id = $1 LIMIT 1`, [
        req.user.id,
      ]);
      const merged = { ...(cur.rows[0]?.privacy_settings || {}), ...incoming };
      const up = await db.query(
        `UPDATE users SET privacy_settings = $2::jsonb, updated_at = NOW()
         WHERE id = $1 RETURNING ${USER_SELECT_COLS}`,
        [req.user.id, JSON.stringify(merged)]
      );
      res.json({ user: serializeUser(up.rows[0]) });
    })
  );

  router.put(
    '/preferences/notifications',
    asyncHandler(async (req, res) => {
      const incoming = notifPrefsSchema.parse(req.body);
      const cur = await db.query(
        `SELECT notification_preferences FROM users WHERE id = $1 LIMIT 1`,
        [req.user.id]
      );
      const merged = { ...(cur.rows[0]?.notification_preferences || {}), ...incoming };
      const up = await db.query(
        `UPDATE users SET notification_preferences = $2::jsonb, updated_at = NOW()
         WHERE id = $1 RETURNING ${USER_SELECT_COLS}`,
        [req.user.id, JSON.stringify(merged)]
      );
      res.json({ user: serializeUser(up.rows[0]) });
    })
  );

  router.get(
    '/sessions',
    asyncHandler(async (req, res) => {
      const result = await db.query(
        `SELECT id, device_label, ip_address, remember_me, last_active_at, created_at, expires_at
         FROM user_sessions
         WHERE user_id = $1 AND revoked_at IS NULL AND expires_at > NOW()
         ORDER BY last_active_at DESC`,
        [req.user.id]
      );
      res.json({
        sessions: result.rows.map((s) => ({
          id: s.id,
          deviceLabel: s.device_label,
          ipAddress: s.ip_address,
          rememberMe: s.remember_me,
          lastActiveAt: s.last_active_at,
          createdAt: s.created_at,
          expiresAt: s.expires_at,
          isCurrent: s.id === req.user.sessionId,
        })),
      });
    })
  );

  router.delete(
    '/sessions/:sessionId',
    asyncHandler(async (req, res) => {
      await db.query(
        `UPDATE user_sessions SET revoked_at = NOW()
         WHERE id = $1 AND user_id = $2 AND revoked_at IS NULL`,
        [req.params.sessionId, req.user.id]
      );
      res.json({ ok: true });
    })
  );

  router.post(
    '/sessions/revoke-others',
    asyncHandler(async (req, res) => {
      if (req.user.sessionId) {
        await db.query(
          `UPDATE user_sessions SET revoked_at = NOW()
           WHERE user_id = $1 AND id <> $2 AND revoked_at IS NULL`,
          [req.user.id, req.user.sessionId]
        );
      }
      res.json({ ok: true });
    })
  );

  router.get(
    '/notifications',
    asyncHandler(async (req, res) => {
      const result = await db.query(
        `SELECT id, category, title, message, href, is_read, created_at
         FROM user_notifications WHERE user_id = $1 ORDER BY created_at DESC LIMIT 60`,
        [req.user.id]
      );
      res.json({
        notifications: result.rows.map((n) => ({
          id: n.id,
          category: n.category,
          title: n.title,
          message: n.message,
          href: n.href,
          isRead: n.is_read,
          createdAt: n.created_at,
        })),
      });
    })
  );

  router.put(
    '/notifications/:id/read',
    asyncHandler(async (req, res) => {
      await db.query(
        `UPDATE user_notifications SET is_read = TRUE WHERE id = $1 AND user_id = $2`,
        [Number(req.params.id), req.user.id]
      );
      res.json({ ok: true });
    })
  );

  router.post(
    '/notifications/read-all',
    asyncHandler(async (req, res) => {
      await db.query(`UPDATE user_notifications SET is_read = TRUE WHERE user_id = $1`, [
        req.user.id,
      ]);
      res.json({ ok: true });
    })
  );

  router.get(
    '/library',
    asyncHandler(async (req, res) => {
      const result = await db.query(
        `SELECT item_type, item_id, title, subtitle, href, meta, saved_at
         FROM personal_library_items WHERE user_id = $1 ORDER BY saved_at DESC`,
        [req.user.id]
      );
      res.json({
        items: result.rows.map((it) => ({
          itemType: it.item_type,
          itemId: it.item_id,
          title: it.title,
          subtitle: it.subtitle,
          href: it.href,
          meta: it.meta || {},
          savedAt: it.saved_at,
        })),
      });
    })
  );

  router.post(
    '/library',
    asyncHandler(async (req, res) => {
      const data = libraryItemSchema.parse(req.body);
      const up = await db.query(
        `INSERT INTO personal_library_items (user_id, item_type, item_id, title, subtitle, href, meta, saved_at)
         VALUES ($1, $2, $3, $4, $5, $6, $7::jsonb, NOW())
         ON CONFLICT (user_id, item_type, item_id) DO UPDATE SET
           title = EXCLUDED.title,
           subtitle = EXCLUDED.subtitle,
           href = EXCLUDED.href,
           meta = EXCLUDED.meta,
           saved_at = NOW()
         RETURNING item_type, item_id, title, subtitle, href, meta, saved_at`,
        [
          req.user.id,
          data.itemType,
          data.itemId,
          data.title,
          data.subtitle,
          data.href,
          JSON.stringify(data.meta || {}),
        ]
      );
      await evaluateAndAwardAchievements(db, req.user.id);
      const row = up.rows[0];
      res.status(201).json({
        item: {
          itemType: row.item_type,
          itemId: row.item_id,
          title: row.title,
          subtitle: row.subtitle,
          href: row.href,
          meta: row.meta || {},
          savedAt: row.saved_at,
        },
      });
    })
  );

  router.delete(
    '/library/:itemType/:itemId',
    asyncHandler(async (req, res) => {
      await db.query(
        `DELETE FROM personal_library_items
         WHERE user_id = $1 AND item_type = $2 AND item_id = $3`,
        [req.user.id, req.params.itemType, decodeURIComponent(req.params.itemId)]
      );
      res.json({ ok: true });
    })
  );

  router.get(
    '/export',
    asyncHandler(async (req, res) => {
      const userId = req.user.id;
      const [userRes, progRes, bmRes, histRes, libRes, prefsRes, achRes, stats] = await Promise.all([
        db.query(`SELECT ${USER_SELECT_COLS} FROM users WHERE id = $1 LIMIT 1`, [userId]),
        db.query(`SELECT * FROM reading_progress WHERE user_id = $1 ORDER BY chapter_id ASC`, [userId]),
        db.query(`SELECT chapter_id, scroll_y, percent, section_title, saved_at FROM bookmarks WHERE user_id = $1`, [userId]),
        db.query(`SELECT chapter_id, action, percent, scroll_y, paragraph_index, section_title, duration_seconds, recorded_at FROM reading_history WHERE user_id = $1 ORDER BY recorded_at DESC`, [userId]),
        db.query(`SELECT item_type, item_id, title, subtitle, href, saved_at FROM personal_library_items WHERE user_id = $1`, [userId]),
        db.query(`SELECT preferences FROM reading_preferences WHERE user_id = $1 LIMIT 1`, [userId]),
        db.query(`SELECT achievement_id, unlocked_at FROM user_achievements WHERE user_id = $1`, [userId]),
        computeReaderMetrics(db, userId),
      ]);

      res.setHeader('Content-Disposition', `attachment; filename="aetheria-archive-${req.user.username}.json"`);
      res.json({
        exportedAt: new Date().toISOString(),
        profile: serializeUser(userRes.rows[0]),
        stats,
        readingProgress: progRes.rows,
        bookmarks: bmRes.rows,
        readingHistory: histRes.rows,
        personalLibrary: libRes.rows,
        readingPreferences: prefsRes.rows[0]?.preferences || DEFAULT_READER_PREFS,
        achievements: achRes.rows,
      });
    })
  );

  router.delete(
    '/',
    asyncHandler(async (req, res) => {
      const data = deleteAccountSchema.parse(req.body);
      const userRes = await db.query(`SELECT password_hash FROM users WHERE id = $1 LIMIT 1`, [
        req.user.id,
      ]);
      if (userRes.rows.length === 0) throw new HttpError(404, 'Account not found.');

      const valid = await bcrypt.compare(data.currentPassword, userRes.rows[0].password_hash);
      if (!valid) throw new HttpError(401, 'Current password is incorrect.');

      await db.query(`DELETE FROM users WHERE id = $1`, [req.user.id]);
      res.clearCookie(AUTH_COOKIE_NAME, {
        httpOnly: true,
        sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
        secure: process.env.NODE_ENV === 'production',
      });
      res.json({ ok: true });
    })
  );

  return router;
}
