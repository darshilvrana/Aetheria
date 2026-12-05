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
