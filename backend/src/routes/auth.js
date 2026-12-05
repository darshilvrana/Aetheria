import { Router } from 'express';
import bcrypt from 'bcryptjs';
import { z } from 'zod';
import {
  AUTH_COOKIE_NAME,
  generateSessionId,
  requireAuth,
  signAuthToken,
} from '../middleware/auth.js';
import { asyncHandler, HttpError } from '../middleware/errorHandler.js';
import {
  createNotification,
  DEFAULT_READER_PREFS,
  dispatchAuthEmail,
  generateRandomToken,
  generateRecoveryCode,
  hashToken,
  parseDeviceLabel,
  serializeUser,
} from '../services/accountService.js';

const USER_SELECT_COLS = `
  id, username, display_name, email, role, email_verified, email_verified_at,
  avatar_url, bio, country, preferred_language, privacy_settings,
  notification_preferences, recovery_code_hash, last_login_at, created_at
`;

const registerSchema = z.object({
  username: z
    .string()
    .trim()
    .min(3, 'Username must be at least 3 characters.')
    .max(32, 'Username cannot exceed 32 characters.')
    .regex(/^[a-zA-Z0-9_-]+$/, 'Username may contain letters, numbers, _ and - only.'),
  displayName: z.string().trim().min(2).max(48).optional(),
  email: z.string().trim().email('Please provide a valid email address.'),
  password: z.string().min(8, 'Password must be at least 8 characters.').max(128),
  rememberMe: z.boolean().optional().default(true),
  adminCode: z.string().optional(),
});

const loginSchema = z.object({
  email: z.string().trim().email('Please enter a valid email address.'),
  password: z.string().min(1, 'Password is required.'),
  rememberMe: z.boolean().optional().default(false),
});

const verifyEmailSchema = z.object({
  token: z.string().trim().min(16, 'Invalid verification token.'),
});

const forgotPasswordSchema = z.object({
  email: z.string().trim().email('Please enter a valid email address.'),
});

const resetPasswordSchema = z
  .object({
    token: z.string().trim().min(16).optional(),
    email: z.string().trim().email().optional(),
    recoveryCode: z.string().trim().min(6).optional(),
    newPassword: z.string().min(8, 'New password must be at least 8 characters.').max(128),
  })
  .refine((v) => Boolean(v.token) || (Boolean(v.email) && Boolean(v.recoveryCode)), {
    message: 'Provide either a password reset token or your email with your recovery seal code.',
  });

function getClientIp(req) {
  const fwd = req.headers['x-forwarded-for'];
  if (typeof fwd === 'string' && fwd.trim()) {
    return fwd.split(',')[0].trim().slice(0, 64);
  }
  return String(req.ip || '').slice(0, 64);
}

function setAuthCookie(res, token, rememberMe = false) {
  const maxAgeMs = rememberMe ? 30 * 24 * 60 * 60 * 1000 : 24 * 60 * 60 * 1000;
  res.cookie(AUTH_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
    secure: process.env.NODE_ENV === 'production',
    maxAge: maxAgeMs,
  });
}

async function createSessionRow(db, req, user, rememberMe) {
  const sessionId = generateSessionId();
  const ttlMs = rememberMe ? 30 * 24 * 60 * 60 * 1000 : 24 * 60 * 60 * 1000;
  const expiresAt = new Date(Date.now() + ttlMs).toISOString();
  const userAgent = String(req.headers['user-agent'] || '').slice(0, 260);
  const ipAddress = getClientIp(req);
  const deviceLabel = parseDeviceLabel(userAgent);

  await db.query(
    `INSERT INTO user_sessions (id, user_id, user_agent, ip_address, device_label, remember_me, expires_at)
     VALUES ($1, $2, $3, $4, $5, $6, $7)`,
    [sessionId, user.id, userAgent, ipAddress, deviceLabel, Boolean(rememberMe), expiresAt]
  );

  return { sessionId, expiresAt };
}

async function issueEmailVerificationToken(db, user, tokenType = 'email_verify', pendingEmail = null) {
  const rawToken = generateRandomToken(24);
  const tokenHash = hashToken(rawToken);
  const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();

  await db.query(
    `UPDATE auth_tokens SET used_at = NOW()
     WHERE user_id = $1 AND token_type = $2 AND used_at IS NULL`,
    [user.id, tokenType]
  );

  await db.query(
    `INSERT INTO auth_tokens (user_id, token_type, token_hash, pending_email, expires_at)
     VALUES ($1, $2, $3, $4, $5)`,
    [user.id, tokenType, tokenHash, pendingEmail, expiresAt]
  );

  const frontendBase = (process.env.FRONTEND_URL || 'http://localhost:5173').split(',')[0].trim().replace(/\/+$/, '');
  const targetEmail = pendingEmail || user.email;
  const verifyLink = `${frontendBase}/verify-email?token=${encodeURIComponent(rawToken)}`;

  const dispatch = await dispatchAuthEmail({
    to: targetEmail,
    subject: 'Verify Your Aetheria Reader Seal',
    text: `Commander ${user.displayName || user.username}, verify your email via: ${verifyLink}`,
    html: `<p>Commander <strong>${user.displayName || user.username}</strong>,</p><p>Verify your Aetheria Chronicle email address using this seal link (valid 24 hours):</p><p><a href="${verifyLink}">${verifyLink}</a></p>`,
  });

  return { rawToken, expiresAt, deliveredVia: dispatch.deliveredVia };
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
      const rawRecoveryCode = generateRecoveryCode();
      const recoveryCodeHash = await bcrypt.hash(rawRecoveryCode, 10);
      const displayName = data.displayName || data.username;

      const userRes = await db.query(
        `INSERT INTO users (username, display_name, email, password_hash, role, recovery_code_hash, last_login_at)
         VALUES ($1, $2, $3, $4, $5, $6, NOW())
         RETURNING ${USER_SELECT_COLS}`,
        [data.username, displayName, data.email.toLowerCase(), passwordHash, role, recoveryCodeHash]
      );
      const user = serializeUser(userRes.rows[0]);

      await Promise.all([
        db.query(
          `INSERT INTO player_progression (user_id, current_rank_index, current_xp, battles_won, territories_claimed)
           VALUES ($1, 0, 0, 0, 0) ON CONFLICT (user_id) DO NOTHING`,
          [user.id]
        ),
        db.query(
          `INSERT INTO reading_stats (user_id) VALUES ($1) ON CONFLICT (user_id) DO NOTHING`,
          [user.id]
        ),
        db.query(
          `INSERT INTO reading_preferences (user_id, preferences)
           VALUES ($1, $2::jsonb) ON CONFLICT (user_id) DO NOTHING`,
          [user.id, JSON.stringify(DEFAULT_READER_PREFS)]
        ),
      ]);

      const verifyInfo = await issueEmailVerificationToken(db, user, 'email_verify');

      await Promise.all([
        createNotification(db, user.id, {
          category: 'security',
          title: 'Chronicle Seal Activated',
          message:
            'Welcome to Aetheria. Verify your email address and store your one-time Chronicle Recovery Seal safely in Account Security.',
          href: '/dashboard?tab=settings',
        }),
        createNotification(db, user.id, {
          category: 'announcement',
          title: 'Volume One — 110 Published Chapters Live',
          message:
            'Your reading progress, exact chapter scroll position, preferences, and library now synchronize across all your devices.',
          href: '/chapters',
        }),
      ]);

      const { sessionId } = await createSessionRow(db, req, user, data.rememberMe);
      const token = signAuthToken(user, { sessionId, rememberMe: data.rememberMe });
      setAuthCookie(res, token, data.rememberMe);

      res.status(201).json({
        user,
        token,
        recoveryCode: rawRecoveryCode,
        verification: {
          deliveredVia: verifyInfo.deliveredVia,
          expiresAt: verifyInfo.expiresAt,
          verificationToken: verifyInfo.deliveredVia === 'email' ? undefined : verifyInfo.rawToken,
        },
      });
    })
  );

  router.post(
    '/login',
    asyncHandler(async (req, res) => {
      const data = loginSchema.parse(req.body);
      const userRes = await db.query(
        `SELECT ${USER_SELECT_COLS}, password_hash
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

      const updated = await db.query(
        `UPDATE users SET last_login_at = NOW(), updated_at = NOW()
         WHERE id = $1
         RETURNING ${USER_SELECT_COLS}`,
        [row.id]
      );
      const user = serializeUser(updated.rows[0]);

      const { sessionId } = await createSessionRow(db, req, user, data.rememberMe);
      const token = signAuthToken(user, { sessionId, rememberMe: data.rememberMe });
      setAuthCookie(res, token, data.rememberMe);

      await createNotification(db, user.id, {
        category: 'security',
        title: 'New Sign-In Recorded',
        message: `Signed in from ${parseDeviceLabel(req.headers['user-agent'])}.`,
        href: '/dashboard?tab=settings',
      });

      res.json({ user, token });
    })
  );

  router.post(
    '/logout',
    asyncHandler(async (req, res) => {
      // Revoke session in DB if a valid token was presented
      const rawAuth = req.headers.authorization || '';
      const rawToken = rawAuth.startsWith('Bearer ')
        ? rawAuth.slice(7).trim()
        : req.cookies?.[AUTH_COOKIE_NAME];

      if (rawToken) {
        try {
          const jwtMod = await import('jsonwebtoken');
          const payload = jwtMod.default.decode(rawToken);
          if (payload?.jti && payload?.sub) {
            await db.query(
              `UPDATE user_sessions SET revoked_at = NOW()
               WHERE id = $1 AND user_id = $2 AND revoked_at IS NULL`,
              [String(payload.jti), Number(payload.sub)]
            );
          }
        } catch {
          // Ignore malformed token on logout
        }
      }

      res.clearCookie(AUTH_COOKIE_NAME, {
        httpOnly: true,
        sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
        secure: process.env.NODE_ENV === 'production',
      });
      res.json({ ok: true });
    })
  );

  router.get(
    '/me',
    requireAuth,
    asyncHandler(async (req, res) => {
      const userRes = await db.query(
        `SELECT ${USER_SELECT_COLS} FROM users WHERE id = $1 LIMIT 1`,
        [req.user.id]
      );
      if (userRes.rows.length === 0) {
        throw new HttpError(404, 'User account no longer exists.');
      }
      res.json({ user: serializeUser(userRes.rows[0]), sessionId: req.user.sessionId });
    })
  );

  router.post(
    '/request-verification',
    requireAuth,
    asyncHandler(async (req, res) => {
      const userRes = await db.query(
        `SELECT ${USER_SELECT_COLS} FROM users WHERE id = $1 LIMIT 1`,
        [req.user.id]
      );
      if (userRes.rows.length === 0) {
        throw new HttpError(404, 'Account not found.');
      }
      const user = serializeUser(userRes.rows[0]);
      if (user.emailVerified) {
        return res.json({ ok: true, alreadyVerified: true, message: 'Email is already verified.' });
      }
      const info = await issueEmailVerificationToken(db, user, 'email_verify');
      res.json({
        ok: true,
        deliveredVia: info.deliveredVia,
        expiresAt: info.expiresAt,
        verificationToken: info.deliveredVia === 'email' ? undefined : info.rawToken,
      });
    })
  );

  router.post(
    '/verify-email',
    asyncHandler(async (req, res) => {
      const { token } = verifyEmailSchema.parse(req.body);
      const tokenHash = hashToken(token);

      const tokRes = await db.query(
        `SELECT id, user_id, token_type, pending_email, expires_at, used_at
         FROM auth_tokens
         WHERE token_hash = $1 AND token_type IN ('email_verify', 'email_change')
         LIMIT 1`,
        [tokenHash]
      );
      if (tokRes.rows.length === 0) {
        throw new HttpError(400, 'Verification token is invalid.');
      }
      const tok = tokRes.rows[0];
      if (tok.used_at) {
        throw new HttpError(400, 'This verification link has already been used.');
      }
      if (new Date(tok.expires_at).getTime() <= Date.now()) {
        throw new HttpError(400, 'Verification link has expired. Request a new verification seal.');
      }

      if (tok.token_type === 'email_change' && tok.pending_email) {
        const collision = await db.query(
          `SELECT id FROM users WHERE LOWER(email) = LOWER($1) AND id <> $2 LIMIT 1`,
          [tok.pending_email, tok.user_id]
        );
        if (collision.rows.length > 0) {
          throw new HttpError(409, 'Pending email is now claimed by another account.');
        }
        await db.query(
          `UPDATE users SET email = $1, email_verified = TRUE, email_verified_at = NOW(), updated_at = NOW()
           WHERE id = $2`,
          [tok.pending_email.toLowerCase(), tok.user_id]
        );
      } else {
        await db.query(
          `UPDATE users SET email_verified = TRUE, email_verified_at = NOW(), updated_at = NOW()
           WHERE id = $1`,
          [tok.user_id]
        );
      }

      await db.query(`UPDATE auth_tokens SET used_at = NOW() WHERE id = $1`, [tok.id]);
      await createNotification(db, tok.user_id, {
        category: 'security',
        title: 'Email Verified',
        message: 'Your account email address has been cryptographically verified.',
        href: '/dashboard?tab=settings',
      });

      const userRes = await db.query(
        `SELECT ${USER_SELECT_COLS} FROM users WHERE id = $1 LIMIT 1`,
        [tok.user_id]
      );
      res.json({ ok: true, user: serializeUser(userRes.rows[0]) });
    })
  );

  router.post(
    '/forgot-password',
    asyncHandler(async (req, res) => {
      const { email } = forgotPasswordSchema.parse(req.body);
      const userRes = await db.query(
        `SELECT id, username, display_name, email, recovery_code_hash
         FROM users WHERE LOWER(email) = LOWER($1) LIMIT 1`,
        [email]
      );

      // Always avoid revealing whether an arbitrary email exists unless returning non-prod reset preview
      if (userRes.rows.length === 0) {
        return res.json({
          ok: true,
          message:
            'If an Aetheria account exists for that email, recovery instructions have been dispatched.',
        });
      }

      const row = userRes.rows[0];
      const rawToken = generateRandomToken(24);
      const tokenHash = hashToken(rawToken);
      const expiresAt = new Date(Date.now() + 60 * 60 * 1000).toISOString();

      await db.query(
        `UPDATE auth_tokens SET used_at = NOW()
         WHERE user_id = $1 AND token_type = 'password_reset' AND used_at IS NULL`,
        [row.id]
      );

      await db.query(
        `INSERT INTO auth_tokens (user_id, token_type, token_hash, expires_at)
         VALUES ($1, 'password_reset', $2, $3)`,
        [row.id, tokenHash, expiresAt]
      );

      const frontendBase = (process.env.FRONTEND_URL || 'http://localhost:5173')
        .split(',')[0]
        .trim()
        .replace(/\/+$/, '');
      const resetLink = `${frontendBase}/reset-password?token=${encodeURIComponent(rawToken)}`;

      const dispatch = await dispatchAuthEmail({
        to: row.email,
        subject: 'Reset Your Aetheria Chronicle Password',
        text: `Reset your Aetheria password (valid 1 hour): ${resetLink}`,
        html: `<p>Commander <strong>${row.display_name || row.username}</strong>,</p><p>Use this secure link within 1 hour to reset your password:</p><p><a href="${resetLink}">${resetLink}</a></p>`,
      });

      res.json({
        ok: true,
        deliveredVia: dispatch.deliveredVia,
        hasRecoveryCode: Boolean(row.recovery_code_hash),
        message:
          dispatch.deliveredVia === 'email'
            ? 'Password reset instructions have been emailed to your address.'
            : 'Reset token issued. If email delivery is not configured, reset directly using your one-time Chronicle Recovery Seal Code or the sandbox token.',
        resetPreviewToken:
          dispatch.deliveredVia !== 'email' && process.env.NODE_ENV !== 'production'
            ? rawToken
            : undefined,
      });
    })
  );

  router.post(
    '/reset-password',
    asyncHandler(async (req, res) => {
      const data = resetPasswordSchema.parse(req.body);
      let targetUserId = null;
      let tokenRowId = null;
      let rotatedRecoveryCode = null;

      if (data.token) {
        const tokenHash = hashToken(data.token);
        const tokRes = await db.query(
          `SELECT id, user_id, expires_at, used_at
           FROM auth_tokens
           WHERE token_hash = $1 AND token_type = 'password_reset'
           LIMIT 1`,
          [tokenHash]
        );
        if (tokRes.rows.length === 0) {
          throw new HttpError(400, 'Password reset token is invalid.');
        }
        const tok = tokRes.rows[0];
        if (tok.used_at) {
          throw new HttpError(400, 'This password reset token has already been used.');
        }
        if (new Date(tok.expires_at).getTime() <= Date.now()) {
          throw new HttpError(400, 'Password reset token has expired.');
        }
        targetUserId = tok.user_id;
        tokenRowId = tok.id;
      } else {
        const userRes = await db.query(
          `SELECT id, recovery_code_hash FROM users WHERE LOWER(email) = LOWER($1) LIMIT 1`,
          [data.email]
        );
        if (userRes.rows.length === 0 || !userRes.rows[0].recovery_code_hash) {
          throw new HttpError(401, 'Invalid email or Chronicle Recovery Seal Code.');
        }
        const match = await bcrypt.compare(
          data.recoveryCode.trim().toUpperCase(),
          userRes.rows[0].recovery_code_hash
        );
        if (!match) {
          throw new HttpError(401, 'Invalid email or Chronicle Recovery Seal Code.');
        }
        targetUserId = userRes.rows[0].id;
        rotatedRecoveryCode = generateRecoveryCode();
      }

      const newPasswordHash = await bcrypt.hash(data.newPassword, 10);

      if (rotatedRecoveryCode) {
        const nextRecHash = await bcrypt.hash(rotatedRecoveryCode, 10);
        await db.query(
          `UPDATE users SET password_hash = $1, recovery_code_hash = $2, updated_at = NOW() WHERE id = $3`,
          [newPasswordHash, nextRecHash, targetUserId]
        );
      } else {
        await db.query(`UPDATE users SET password_hash = $1, updated_at = NOW() WHERE id = $2`, [
          newPasswordHash,
          targetUserId,
        ]);
      }

      if (tokenRowId) {
        await db.query(`UPDATE auth_tokens SET used_at = NOW() WHERE id = $1`, [tokenRowId]);
      }

      // Revoke all existing sessions cleanly on password reset
      await db.query(
        `UPDATE user_sessions SET revoked_at = NOW() WHERE user_id = $1 AND revoked_at IS NULL`,
        [targetUserId]
      );

      await createNotification(db, targetUserId, {
        category: 'security',
        title: 'Password Reset Completed',
        message: 'Your password was reset and all previous device sessions were signed out.',
        href: '/dashboard?tab=settings',
      });

      res.clearCookie(AUTH_COOKIE_NAME, {
        httpOnly: true,
        sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
        secure: process.env.NODE_ENV === 'production',
      });

      res.json({
        ok: true,
        message: 'Password updated successfully. You may now sign in.',
        newRecoveryCode: rotatedRecoveryCode || undefined,
      });
    })
  );

  return router;
}
