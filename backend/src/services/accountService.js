import crypto from 'node:crypto';
import bcrypt from 'bcryptjs';

export const DEFAULT_READER_PREFS = {
  fontFamily: 'serif',
  fontSizeIndex: 1,
  lineSpacing: 'relaxed',
  readingWidth: 'balanced',
  readingMode: 'dark',
  readerTheme: 'void',
  backgroundColor: 'default',
  textAlign: 'left',
  reducedMotion: false,
  showLoreLinks: true,
  sidebarSide: 'right',
};

export const ACHIEVEMENTS_CATALOG = [
  {
    id: 'ach-first-fracture',
    title: 'Witness of the First Fracture',
    readerTitle: 'Initiate of the Seal',
    description: 'Complete your very first chapter of Aetheria: The Unwritten Absolute.',
    tier: 'Mortal',
    metric: 'completedChapters',
    threshold: 1,
  },
  {
    id: 'ach-five-chapters',
    title: 'Citadel Chronicler',
    readerTitle: 'Line-Runner',
    description: 'Complete 5 published chapters across the Astraveth tether arcs.',
    tier: 'Trained Mortal',
    metric: 'completedChapters',
    threshold: 5,
  },
  {
    id: 'ach-fifteen-chapters',
    title: 'Veteran of Frost & Iron',
    readerTitle: 'Vanguard Reader',
    description: 'Complete 15 chapters and trace Aetherion-Zero’s ascent.',
    tier: 'Commander',
    metric: 'completedChapters',
    threshold: 15,
  },
  {
    id: 'ach-arc1-conqueror',
    title: 'Keeper of Arc I',
    readerTitle: 'Sealbearer of Arc I',
    description: 'Complete at least 45 chapters across the First Mortal Arc.',
    tier: 'Sovereign',
    metric: 'completedChapters',
    threshold: 45,
  },
  {
    id: 'ach-arc2-conqueror',
    title: 'Grand Admiral of the Sky-Lanes',
    readerTitle: 'Archivist Sovereign',
    description: 'Complete 100 chapters through the Stormhaven & Sky-Port campaigns.',
    tier: 'Emperor',
    metric: 'completedChapters',
    threshold: 100,
  },
  {
    id: 'ach-words-25k',
    title: 'Rune-Bound Scholar',
    readerTitle: 'Runescript Adept',
    description: 'Read 25,000+ canonical words in completed manuscripts.',
    tier: 'Trained Mortal',
    metric: 'totalWordsRead',
    threshold: 25000,
  },
  {
    id: 'ach-words-150k',
    title: 'Master of the Ledger',
    readerTitle: 'Imperial Lexicographer',
    description: 'Read 150,000+ canonical words across Aetheria volumes.',
    tier: 'Sovereign',
    metric: 'totalWordsRead',
    threshold: 150000,
  },
  {
    id: 'ach-streak-3',
    title: 'Three-Watch Vigil',
    readerTitle: 'Watchman of Zero',
    description: 'Maintain an active reading streak across 3 consecutive days.',
    tier: 'Mortal',
    metric: 'longestStreak',
    threshold: 3,
  },
  {
    id: 'ach-streak-7',
    title: 'Seven-Crown Devotion',
    readerTitle: 'Sovereign Chronicler',
    description: 'Maintain an unbroken reading streak for 7 consecutive days.',
    tier: 'Sovereign',
    metric: 'longestStreak',
    threshold: 7,
  },
  {
    id: 'ach-time-60m',
    title: 'Hour of the Ouroboros',
    readerTitle: 'Night-Watch Scholar',
    description: 'Accumulate at least 1 hour (60 minutes) of tracked active reading.',
    tier: 'Trained Mortal',
    metric: 'totalMinutesRead',
    threshold: 60,
  },
  {
    id: 'ach-library-curator',
    title: 'Keeper of the Personal Archive',
    readerTitle: 'Reliquary Curator',
    description: 'Bookmark or save at least 3 chapters, realms, leaders, or relics.',
    tier: 'Commander',
    metric: 'savedEntriesCount',
    threshold: 3,
  },
];

export function hashToken(raw) {
  return crypto.createHash('sha256').update(String(raw)).digest('hex');
}

export function generateRandomToken(bytes = 32) {
  return crypto.randomBytes(bytes).toString('hex');
}

export function generateRecoveryCode() {
  const seg = () => crypto.randomBytes(2).toString('hex').toUpperCase();
  return `AETH-${seg()}-${seg()}-${seg()}`;
}

export async function hashSecretValue(raw) {
  return bcrypt.hash(String(raw), 10);
}

export function parseDeviceLabel(userAgent = '') {
  const ua = String(userAgent || '');
  let browser = 'Web Browser';
  if (/Edg\//i.test(ua)) browser = 'Edge';
  else if (/Chrome\//i.test(ua) && !/Chromium/i.test(ua)) browser = 'Chrome';
  else if (/Firefox\//i.test(ua)) browser = 'Firefox';
  else if (/Safari\//i.test(ua) && !/Chrome/i.test(ua)) browser = 'Safari';
  else if (/node/i.test(ua) || !ua) browser = 'API Client';

  let os = 'Desktop';
  if (/iPhone|iPad|iOS/i.test(ua)) os = 'iOS';
  else if (/Android/i.test(ua)) os = 'Android';
  else if (/Windows/i.test(ua)) os = 'Windows';
  else if (/Mac OS X|Macintosh/i.test(ua)) os = 'macOS';
  else if (/Linux/i.test(ua)) os = 'Linux';

  return `${browser} • ${os}`;
}

export function serializeUser(row) {
  const defaultPrivacy = {
    profilePublic: false,
    showReadingActivity: true,
    showStreak: true,
  };
  const defaultNotifs = {
    newChapters: true,
    bookmarkUpdates: true,
    readingMilestones: true,
    securityAlerts: true,
    announcements: true,
  };

  return {
    id: row.id,
    username: row.username,
    displayName: row.display_name || row.username,
    email: row.email,
    role: row.role,
    emailVerified: Boolean(row.email_verified),
    emailVerifiedAt: row.email_verified_at || null,
    avatarUrl: row.avatar_url || null,
    bio: row.bio || '',
    country: row.country || '',
    preferredLanguage: row.preferred_language || 'English',
    privacySettings: { ...defaultPrivacy, ...(row.privacy_settings || {}) },
    notificationPreferences: { ...defaultNotifs, ...(row.notification_preferences || {}) },
    recoveryCodeReady: Boolean(row.recovery_code_hash),
    lastLoginAt: row.last_login_at || null,
    createdAt: row.created_at,
  };
}

export async function dispatchAuthEmail({ to, subject, html, text }) {
  const resendKey = process.env.RESEND_API_KEY;
  if (resendKey && to) {
    try {
      const from = process.env.EMAIL_FROM || 'Aetheria Chronicle <noreply@aetheria.world>';
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ from, to: [to], subject, html, text }),
      });
      if (res.ok) {
        return { deliveredVia: 'email' };
      }
    } catch {
      // Fallback cleanly to in-app seal delivery status below
    }
  }
  return { deliveredVia: 'in-app-seal' };
}

export async function createNotification(db, userId, { category, title, message, href = null }) {
  const userRes = await db.query(
    `SELECT notification_preferences FROM users WHERE id = $1 LIMIT 1`,
    [userId]
  );
  if (userRes.rows.length === 0) return null;

  const prefs = userRes.rows[0].notification_preferences || {};
  const prefKeyByCategory = {
    new_chapter: 'newChapters',
    bookmark_update: 'bookmarkUpdates',
    milestone: 'readingMilestones',
    security: 'securityAlerts',
    announcement: 'announcements',
  };
  const key = prefKeyByCategory[category];
  if (category !== 'security' && key && prefs[key] === false) {
    return null;
  }

  const ins = await db.query(
    `INSERT INTO user_notifications (user_id, category, title, message, href)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING id, category, title, message, href, is_read, created_at`,
    [userId, category, title, message, href]
  );
  return ins.rows[0];
}

export async function computeReaderMetrics(db, userId) {
  const [progressRes, statsRes, bookmarksRes, libraryRes] = await Promise.all([
    db.query(
      `SELECT rp.chapter_id, rp.percent, rp.is_completed, rp.scroll_y, rp.paragraph_index,
              rp.section_title, rp.reading_time_seconds, c.word_count
       FROM reading_progress rp
       LEFT JOIN chapters c ON c.id = rp.chapter_id
       WHERE rp.user_id = $1`,
      [userId]
    ),
    db.query(`SELECT * FROM reading_stats WHERE user_id = $1 LIMIT 1`, [userId]),
    db.query(`SELECT COUNT(*)::int AS cnt FROM bookmarks WHERE user_id = $1`, [userId]),
    db.query(`SELECT COUNT(*)::int AS cnt FROM personal_library_items WHERE user_id = $1`, [userId]),
  ]);

  const completedRows = progressRes.rows.filter((r) => r.is_completed || r.percent >= 95);
  const completedChapters = completedRows.length;
  const totalWordsRead = completedRows.reduce((acc, r) => acc + (Number(r.word_count) || 0), 0);
  const stats = statsRes.rows[0] || {};
  const totalSecondsRead = Number(stats.total_reading_seconds || 0);
  const totalMinutesRead = Math.floor(totalSecondsRead / 60);
  const currentStreak = Number(stats.current_streak || 0);
  const longestStreak = Math.max(currentStreak, Number(stats.longest_streak || 0));
  const bookmarksCount = Number(bookmarksRes.rows[0]?.cnt || 0);
  const savedItemsCount = Number(libraryRes.rows[0]?.cnt || 0);
  const savedEntriesCount = bookmarksCount + savedItemsCount;

  return {
    completedChapters,
    totalWordsRead,
    totalSecondsRead,
    totalMinutesRead,
    currentStreak,
    longestStreak,
    bookmarksCount,
    savedItemsCount,
    savedEntriesCount,
    inProgressChapters: progressRes.rows.filter((r) => !r.is_completed && r.percent > 0 && r.percent < 95).length,
    totalTrackedChapters: progressRes.rows.length,
  };
}

export async function evaluateAndAwardAchievements(db, userId) {
  const metrics = await computeReaderMetrics(db, userId);
  const newlyUnlocked = [];

  for (const ach of ACHIEVEMENTS_CATALOG) {
    const val = Number(metrics[ach.metric] || 0);
    if (val >= ach.threshold) {
      const ins = await db.query(
        `INSERT INTO user_achievements (user_id, achievement_id)
         VALUES ($1, $2)
         ON CONFLICT (user_id, achievement_id) DO NOTHING
         RETURNING achievement_id, unlocked_at`,
        [userId, ach.id]
      );
      if (ins.rows.length > 0) {
        newlyUnlocked.push({ ...ach, unlockedAt: ins.rows[0].unlocked_at });
        await createNotification(db, userId, {
          category: 'milestone',
          title: `Achievement Unlocked: ${ach.title}`,
          message: `${ach.description} Reader Title earned: ${ach.readerTitle}.`,
          href: '/dashboard?tab=achievements',
        });
      }
    }
  }

  return { metrics, newlyUnlocked };
}
