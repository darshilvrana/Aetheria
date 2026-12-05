import crypto from 'node:crypto';
import jwt from 'jsonwebtoken';

export const AUTH_COOKIE_NAME = 'aetheria_token';

function getJwtSecret() {
  const secret = process.env.JWT_SECRET;
  if (!secret || secret.length < 16) {
    if (process.env.NODE_ENV === 'production') {
      throw new Error('JWT_SECRET must be set to at least 16 characters in production.');
    }
    return 'dev-only-aetheria-secret-change-in-production';
  }
  return secret;
}

export function generateSessionId() {
  return crypto.randomUUID();
}

export function signAuthToken(user, options = {}) {
  const { sessionId = null, rememberMe = false, expiresIn = null } = options;
  const ttl = expiresIn || (rememberMe ? '30d' : process.env.JWT_EXPIRES_IN || '7d');
  return jwt.sign(
    {
      sub: user.id,
      username: user.username,
      email: user.email,
      role: user.role,
      jti: sessionId || undefined,
    },
    getJwtSecret(),
    { expiresIn: ttl }
  );
}

export function extractToken(req) {
  const authHeader = req.headers.authorization || '';
  if (authHeader.startsWith('Bearer ')) {
    return authHeader.slice(7).trim();
  }
  if (req.cookies && req.cookies[AUTH_COOKIE_NAME]) {
    return req.cookies[AUTH_COOKIE_NAME];
  }
  return null;
}

async function resolveVerifiedSessionUser(req, payload) {
  const userId = Number(payload.sub);
  if (!Number.isInteger(userId) || userId <= 0) return null;

  if (req.db && payload.jti) {
    const sessRes = await req.db.query(
      `SELECT id, revoked_at, expires_at FROM user_sessions
       WHERE id = $1 AND user_id = $2 LIMIT 1`,
      [String(payload.jti), userId]
    );
    if (sessRes.rows.length === 0) return null;
    const sess = sessRes.rows[0];
    if (sess.revoked_at || new Date(sess.expires_at).getTime() <= Date.now()) {
      return null;
    }
    // Lightweight heartbeat update
    req.db
      .query(`UPDATE user_sessions SET last_active_at = NOW() WHERE id = $1`, [String(payload.jti)])
      .catch(() => {});
  }

  return {
    id: userId,
    username: payload.username,
    email: payload.email,
    role: payload.role,
    sessionId: payload.jti || null,
  };
}

export async function optionalAuth(req, _res, next) {
  const token = extractToken(req);
  if (!token) {
    req.user = null;
    return next();
  }
  try {
    const payload = jwt.verify(token, getJwtSecret());
    req.user = await resolveVerifiedSessionUser(req, payload);
  } catch {
    req.user = null;
  }
  return next();
}

export async function requireAuth(req, res, next) {
  const token = extractToken(req);
  if (!token) {
    return res.status(401).json({ error: 'Authentication required.' });
  }
  try {
    const payload = jwt.verify(token, getJwtSecret());
    const verifiedUser = await resolveVerifiedSessionUser(req, payload);
    if (!verifiedUser) {
      return res.status(401).json({ error: 'Session has been revoked or expired. Please sign in again.' });
    }
    req.user = verifiedUser;
    return next();
  } catch {
    return res.status(401).json({ error: 'Invalid or expired authentication token.' });
  }
}

export function requireAdmin(req, res, next) {
  if (!req.user) {
    return res.status(401).json({ error: 'Authentication required.' });
  }
  if (req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Administrator privileges required.' });
  }
  return next();
}
