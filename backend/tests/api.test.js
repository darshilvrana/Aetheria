import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { PGlite } from '@electric-sql/pglite';
import { seedDatabase } from '../../database/seed.js';
import { createApp } from '../src/app.js';

let pg;
let server;
let baseUrl;

async function reqJson(method, path, body = null, token = null) {
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers.Authorization = `Bearer ${token}`;
  const res = await fetch(`${baseUrl}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json();
  return { status: res.status, data };
}

test.before(async () => {
  process.env.ADMIN_INVITE_CODE = 'test-admin-secret';
  pg = new PGlite();

  // PGlite adapter matching pg.Pool .query(sql, params) interface
  const dbAdapter = {
    query: async (sql, params = []) => {
      // Multi-statement DDL (migration) requires exec when params are empty
      if (params.length === 0 && sql.includes('CREATE TABLE')) {
        await pg.exec(sql);
        return { rows: [] };
      }
      return pg.query(sql, params);
    },
  };

  await seedDatabase(dbAdapter);

  const app = createApp(dbAdapter, { disableRateLimit: true });
  await new Promise((resolve) => {
    server = http.createServer(app);
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      baseUrl = `http://127.0.0.1:${addr.port}`;
      resolve();
    });
  });
});

test.after(async () => {
  if (server) {
    await new Promise((resolve) => server.close(resolve));
  }
  if (pg) await pg.close();
});

test('Health check & seeded 110 chapters + 12 arcs metadata list without prose bloat', async () => {
  const health = await reqJson('GET', '/api/health');
  assert.equal(health.status, 200);
  assert.equal(health.data.ok, true);

  const overview = await reqJson('GET', '/api/novel/overview');
  assert.equal(overview.status, 200);
  assert.equal(overview.data.stats.publishedChapters, 110);
  assert.equal(overview.data.stats.totalWords, 458788);
  assert.equal(overview.data.roadmap.length, 12);
  const arc2 = overview.data.roadmap.find((a) => a.id === 'arc-2');
  assert.equal(arc2?.publishedCount, 65);

  const list = await reqJson('GET', '/api/chapters?limit=15&page=1');
  assert.equal(list.status, 200);
  assert.equal(list.data.items.length, 15);
  assert.equal(list.data.pagination.total, 110);
  assert.equal(list.data.items[0].content, undefined, 'List endpoint must NOT include full prose');

  const fullList = await reqJson('GET', '/api/chapters?limit=200&page=1');
  assert.equal(fullList.status, 200);
  assert.equal(fullList.data.items.length, 110);

  const ch46 = await reqJson('GET', '/api/chapters/46');
  assert.equal(ch46.status, 200);
  assert.equal(ch46.data.chapter.arcId, 'arc-2');
  assert.ok(ch46.data.chapter.wordCount >= 3000);
  assert.equal(ch46.data.prevChapter.id, 45);
  assert.equal(ch46.data.nextChapter.id, 47);

  const ch110 = await reqJson('GET', '/api/chapters/110');
  assert.equal(ch110.status, 200);
  assert.equal(ch110.data.chapter.arcId, 'arc-2');
  assert.equal(ch110.data.chapter.protagonistLevel, 20);
  assert.equal(ch110.data.prevChapter.id, 109);
  assert.equal(ch110.data.nextChapter, null);

  const ch1 = await reqJson('GET', '/api/chapters/1');
  assert.equal(ch1.status, 200);
  assert.equal(ch1.data.chapter.id, 1);
  assert.ok(Array.isArray(ch1.data.chapter.content));
  assert.ok(ch1.data.chapter.wordCount >= 3000);
  assert.equal(ch1.data.prevChapter, null);
  assert.equal(ch1.data.nextChapter.id, 2);
});

test('Auth, reading progress, bookmark, progression sync, comments, and admin 3000-word guard', async () => {
  // Register reader
  const reg = await reqJson('POST', '/api/auth/register', {
    username: 'kestrel_reader',
    email: 'reader@aetheria.test',
    password: 'password123',
  });
  assert.equal(reg.status, 201);
  assert.equal(reg.data.user.role, 'reader');
  assert.equal(reg.data.user.passwordHash, undefined);
  const readerToken = reg.data.token;

  // Save & load progress + bookmark
  const progPut = await reqJson('PUT', '/api/progress/1', { percent: 64 }, readerToken);
  assert.equal(progPut.status, 200);
  assert.equal(progPut.data.percent, 64);

  const bmPut = await reqJson(
    'PUT',
    '/api/bookmarks/1',
    { scrollY: 1420, percent: 64, sectionTitle: 'Section III — Breath in Cold Limestone' },
    readerToken
  );
  assert.equal(bmPut.status, 200);
  assert.equal(bmPut.data.bookmark.scrollY, 1420);

  // Player progression sync + leaderboard
  const xpPut = await reqJson(
    'PUT',
    '/api/progression',
    { currentRankIndex: 2, currentXP: 6500, battlesWon: 3, territoriesClaimed: 1 },
    readerToken
  );
  assert.equal(xpPut.status, 200);
  assert.equal(xpPut.data.progression.currentXP, 6500);

  const lb = await reqJson('GET', '/api/progression/leaderboard');
  assert.equal(lb.status, 200);
  assert.equal(lb.data.leaderboard[0].username, 'kestrel_reader');

  // Comments
  const cPost = await reqJson(
    'POST',
    '/api/chapters/1/comments',
    { body: 'Incredible opening fracture sequence.' },
    readerToken
  );
  assert.equal(cPost.status, 201);
  const cList = await reqJson('GET', '/api/chapters/1/comments');
  assert.equal(cList.status, 200);
  assert.equal(cList.data.total, 1);

  // Reader blocked from admin publishing
  const forbidden = await reqJson(
    'POST',
    '/api/chapters',
    {
      arcId: 'arc-2',
      title: 'Chapter 46: Unauthorized',
      subtitle: 'Test',
      summary: 'Test summary text long enough',
      status: 'published',
      content: ['Too short'],
    },
    readerToken
  );
  assert.equal(forbidden.status, 403);

  // Register admin & verify 3,000-word guard
  const adminReg = await reqJson('POST', '/api/auth/register', {
    username: 'zenith_admin',
    email: 'admin@aetheria.test',
    password: 'password123',
    adminCode: 'test-admin-secret',
  });
  assert.equal(adminReg.status, 201);
  assert.equal(adminReg.data.user.role, 'admin');
  const adminToken = adminReg.data.token;

  const shortPublish = await reqJson(
    'POST',
    '/api/chapters',
    {
      arcId: 'arc-2',
      title: 'Chapter 46: Short Draft',
      subtitle: 'Test',
      summary: 'Test summary text long enough',
      status: 'published',
      content: ['Only five words here.'],
    },
    adminToken
  );
  assert.equal(shortPublish.status, 400);

  const validDraft = await reqJson(
    'POST',
    '/api/chapters',
    {
      arcId: 'arc-2',
      title: 'Chapter 46: Draft Saved Safely',
      subtitle: '1492 AE • Aero-Nadir Docks',
      summary: 'Valid draft saved to database before writing full 3,000 words.',
      status: 'drafted',
      content: ['Section I — Harbor Mist', 'Opening draft paragraph.'],
    },
    adminToken
  );
  assert.equal(validDraft.status, 201);
  assert.equal(validDraft.data.chapter.status, 'drafted');
});

test('Grand Reliquary API returns 500+ seeded artifacts across all 8 tiers with filters & comparison', async () => {
  const listRes = await reqJson('GET', '/api/artifacts?limit=50');
  assert.equal(listRes.status, 200);
  assert.ok(listRes.data.pagination.total >= 500, `Expected >=500 artifacts, got ${listRes.data.pagination.total}`);
  assert.equal(Object.keys(listRes.data.tierCounts).length, 8);

  const primRes = await reqJson('GET', '/api/artifacts?tier=primordial-absolute&limit=30');
  assert.equal(primRes.status, 200);
  assert.ok(primRes.data.pagination.total >= 20);

  const zeroTablet = await reqJson('GET', '/api/artifacts/art-prim-ch1-zero-tablet');
  assert.equal(zeroTablet.status, 200);
  assert.equal(zeroTablet.data.artifact.firstAppearanceChapterId, 1);

  const ch1Res = await reqJson('GET', '/api/chapters/1');
  assert.equal(ch1Res.status, 200);
  assert.ok(Array.isArray(ch1Res.data.chapter.artifactIds));
  assert.ok(ch1Res.data.chapter.artifactIds.includes('art-prim-ch1-zero-tablet'));

  const cmpRes = await reqJson(
    'GET',
    '/api/artifacts/compare?ids=art-prim-ch1-zero-tablet,art-sov-aurelia-lux-staff'
  );
  assert.equal(cmpRes.status, 200);
  assert.equal(cmpRes.data.items.length, 2);
});

test('Premium auth verification, password recovery, session revocation, reading sync & personal dashboard', async () => {
  // Register user with Remember Me
  const reg = await reqJson('POST', '/api/auth/register', {
    username: 'archivist_zero',
    displayName: 'Archivist Zero',
    email: 'archivist@aetheria.test',
    password: 'StrongPassword#2026',
    rememberMe: true,
  });
  assert.equal(reg.status, 201);
  assert.ok(reg.data.recoveryCode, 'One-time recovery code generated on register');
  assert.ok(reg.data.verification?.verificationToken, 'Verification token generated');
  const firstToken = reg.data.token;
  const verifyToken = reg.data.verification.verificationToken;

  // Verify email
  const verifyRes = await reqJson('POST', '/api/auth/verify-email', { token: verifyToken });
  assert.equal(verifyRes.status, 200);
  assert.equal(verifyRes.data.user.emailVerified, true);

  // Reading Chapter 5 deeper sets lastReadChapter and exact scrollY/paragraphIndex
  const nowTs = Date.now();
  const read5 = await reqJson(
    'PUT',
    '/api/progress/5',
    {
      percent: 42,
      scrollY: 1850,
      paragraphIndex: 14,
      sectionId: 'sec-2',
      sectionTitle: 'Section II — Ash Below the Spire',
      durationSeconds: 95,
      clientUpdatedAt: nowTs,
      eventType: 'read',
    },
    firstToken
  );
  assert.equal(read5.status, 200);
  assert.equal(read5.data.scrollY, 1850);
  assert.equal(read5.data.paragraphIndex, 14);

  // Peeking/opening Chapter 8 without reading should update lastOpenedChapter ONLY, NOT lastReadChapter
  await reqJson(
    'PUT',
    '/api/progress/8',
    { percent: 0, scrollY: 0, paragraphIndex: 0, eventType: 'opened' },
    firstToken
  );

  // Stale client packet with older timestamp must NOT overwrite newer position
  const staleRes = await reqJson(
    'PUT',
    '/api/progress/5',
    {
      percent: 12,
      scrollY: 200,
      paragraphIndex: 2,
      clientUpdatedAt: nowTs - 15000,
      eventType: 'read',
    },
    firstToken
  );
  assert.equal(staleRes.status, 200);
  assert.equal(staleRes.data.staleIgnored, true);
  assert.equal(staleRes.data.scrollY, 1850);

  // Continue Reading endpoint preserves exact chapter + position and keeps lastOpened vs lastRead distinct
  const contRes = await reqJson('GET', '/api/reading/continue', null, firstToken);
  assert.equal(contRes.status, 200);
  assert.equal(contRes.data.lastReadChapter.chapterId, 5);
  assert.equal(contRes.data.lastReadChapter.scrollY, 1850);
  assert.equal(contRes.data.lastOpenedChapter.chapterId, 8);
  assert.equal(contRes.data.continueReading.chapterId, 5);
  assert.equal(contRes.data.streak.currentStreak >= 1, true);

  // Manual completion toggles chapter 1 and unlocks achievement + milestone notification
  const completeCh1 = await reqJson('POST', '/api/progress/1/complete', { completed: true }, firstToken);
  assert.equal(completeCh1.status, 200);
  assert.equal(completeCh1.data.progress.isCompleted, true);
  assert.ok(completeCh1.data.newlyUnlockedAchievements.some((a) => a.id === 'ach-first-fracture'));

  // Reader preferences sync across devices
  const prefSave = await reqJson(
    'PUT',
    '/api/reading/preferences',
    { fontFamily: 'mono', fontSizeIndex: 3, readingWidth: 'wide', textAlign: 'justify' },
    firstToken
  );
  assert.equal(prefSave.status, 200);
  assert.equal(prefSave.data.preferences.fontFamily, 'mono');

  // Personal library favorite save & remove
  const libSave = await reqJson(
    'POST',
    '/api/account/library',
    {
      itemType: 'character',
      itemId: 'aetherion-zero',
      title: 'Aetherion-Zero',
      subtitle: 'Former Level 999 Absolute',
      href: '/supremes/aetherion-zero',
    },
    firstToken
  );
  assert.equal(libSave.status, 201);

  // Dashboard aggregation & data export
  const dash = await reqJson('GET', '/api/account/dashboard', null, firstToken);
  assert.equal(dash.status, 200);
  assert.equal(dash.data.user.displayName, 'Archivist Zero');
  assert.equal(dash.data.preferences.fontFamily, 'mono');
  assert.ok(dash.data.libraryItems.length >= 1);
  assert.ok(dash.data.notifications.length >= 2);
  assert.ok(dash.data.sessions.length >= 1);

  const exportRes = await reqJson('GET', '/api/account/export', null, firstToken);
  assert.equal(exportRes.status, 200);
  assert.equal(exportRes.data.profile.passwordHash, undefined);

  // Second user cannot read first user's dashboard or delete account
  const otherReg = await reqJson('POST', '/api/auth/register', {
    username: 'intruder_user',
    email: 'intruder@aetheria.test',
    password: 'IntruderPass#2026',
  });
  const otherToken = otherReg.data.token;
  const otherDash = await reqJson('GET', '/api/account/dashboard', null, otherToken);
  assert.equal(otherDash.data.user.email, 'intruder@aetheria.test');
  assert.equal(otherDash.data.libraryItems.length, 0);

  // Forgot & Reset Password revokes previous sessions
  const forgot = await reqJson('POST', '/api/auth/forgot-password', { email: 'archivist@aetheria.test' });
  assert.equal(forgot.status, 200);
  assert.ok(forgot.data.resetPreviewToken);

  const reset = await reqJson('POST', '/api/auth/reset-password', {
    token: forgot.data.resetPreviewToken,
    newPassword: 'RotatedPassword#2026',
  });
  assert.equal(reset.status, 200);

  // Old token MUST be revoked now
  const revokedCheck = await reqJson('GET', '/api/account/dashboard', null, firstToken);
  assert.equal(revokedCheck.status, 401);

  // Login with new password works cleanly
  const relogin = await reqJson('POST', '/api/auth/login', {
    email: 'archivist@aetheria.test',
    password: 'RotatedPassword#2026',
    rememberMe: true,
  });
  assert.equal(relogin.status, 200);
  const newToken = relogin.data.token;

  // Delete account cleanly with confirmation
  const delRes = await reqJson(
    'DELETE',
    '/api/account',
    { currentPassword: 'RotatedPassword#2026', confirmation: 'DELETE' },
    newToken
  );
  assert.equal(delRes.status, 200);

  const afterDel = await reqJson('GET', '/api/auth/me', null, newToken);
  assert.equal(afterDel.status, 401);
});
