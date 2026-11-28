import { Router } from 'express';
import bcrypt from 'bcryptjs';
import { z } from 'zod';
import { AUTH_COOKIE_NAME, requireAuth, signAuthToken } from '../middleware/auth.js';
import { asyncHandler, HttpError } from '../middleware/errorHandler.js';

const registerSchema = z.object({
  username: z.string().trim().min(3).max(32).regex(/^[a-zA-Z0-9_-]+$/, 'Username may contain letters, numbers, _ and - only.'),
  email: z.string().trim().email(),
  password: z.string().min(6).max(128),
  adminCode: z.string().optional(),
});

const loginSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(1),
});

function serializeUser(row) {
  return {
    id: row.id,
    username: row.username,
    email: row.email,
    role: row.role,
    createdAt: row.created_at,
  };
}

function setAuthCookie(res, token) {
  res.cookie(AUTH_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
    secure: process.env.NODE_ENV === 'production',
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
}

export function createAuthRouter(db) {
  const router = Router();

  router.post(
    '/register',
    asyncHandler(async (req, res) => {
      const data = registerSchema.parse(req.body);
      const existing = await db.query(
        `SELECT id FROM users WHERE LOWER(email) = LOWER($1) OR LOWER(username) = LOWER($2) LIMIT 1`,
        [data.email, data.username]
      );
      if (existing.rows.length > 0) {
        throw new HttpError(409, 'Email or username is already registered.');
      }

      const role =
        data.adminCode &&
        process.env.ADMIN_INVITE_CODE &&
        data.adminCode === process.env.ADMIN_INVITE_CODE
          ? 'admin'
          : 'reader';

      const passwordHash = await bcrypt.hash(data.password, 10);

      const userRes = await db.query(
        `INSERT INTO users (username, email, password_hash, role)
         VALUES ($1, $2, $3, $4)
         RETURNING id, username, email, role, created_at`,
        [data.username, data.email.toLowerCase(), passwordHash, role]
      );
      const user = serializeUser(userRes.rows[0]);

      await db.query(
        `INSERT INTO player_progression (user_id, current_rank_index, current_xp, battles_won, territories_claimed)
         VALUES ($1, 0, 0, 0, 0) ON CONFLICT (user_id) DO NOTHING`,
        [user.id]
      );

      const token = signAuthToken(user);
      setAuthCookie(res, token);
      res.status(201).json({ user, token });
    })
  );

  router.post(
    '/login',
    asyncHandler(async (req, res) => {
      const data = loginSchema.parse(req.body);
      const userRes = await db.query(
        `SELECT id, username, email, password_hash, role, created_at
         FROM users WHERE LOWER(email) = LOWER($1) LIMIT 1`,
        [data.email]
      );
      if (userRes.rows.length === 0) {
        throw new HttpError(401, 'Invalid email or password.');
      }
      const row = userRes.rows[0];
      const valid = await bcrypt.compare(data.password, row.password_hash);
      if (!valid) {
        throw new HttpError(401, 'Invalid email or password.');
      }

      const user = serializeUser(row);
      const token = signAuthToken(user);
      setAuthCookie(res, token);
      res.json({ user, token });
    })
  );

  router.post('/logout', (_req, res) => {
    res.clearCookie(AUTH_COOKIE_NAME, {
      httpOnly: true,
      sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
      secure: process.env.NODE_ENV === 'production',
    });
    res.json({ ok: true });
  });

  router.get(
    '/me',
    requireAuth,
    asyncHandler(async (req, res) => {
      const userRes = await db.query(
        `SELECT id, username, email, role, created_at FROM users WHERE id = $1 LIMIT 1`,
        [req.user.id]
      );
      if (userRes.rows.length === 0) {
        throw new HttpError(404, 'User account no longer exists.');
      }
      res.json({ user: serializeUser(userRes.rows[0]) });
    })
  );

  return router;
}
