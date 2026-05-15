/**
 * Netlify Function: auth-email
 *
 * Handles email/password signup and signin.
 *
 * POST { action: 'signup', email, password, displayName }
 * POST { action: 'signin', email, password }
 * → { token }   on success
 * → { error }   on failure
 *
 * Users are stored in Netlify Blobs (store: ug-users).
 * Passwords are hashed with PBKDF2-SHA512 (100 000 iterations) — no npm deps.
 *
 * Required Netlify env vars:
 *   SESSION_SECRET  — same shared secret as admin/staff/discord/steam
 */

const crypto = require('crypto');

let getStore;
try { ({ getStore } = require('@netlify/blobs')); }
catch (_) { getStore = null; }

const STORE_NAME = 'ug-users';
const PBKDF2_ITER = 100_000;

exports.handler = async (event) => {
  const headers = {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS'
  };

  if (event.httpMethod === 'OPTIONS') return { statusCode: 204, headers, body: '' };
  if (event.httpMethod !== 'POST')   return { statusCode: 405, headers, body: JSON.stringify({ error: 'Method not allowed' }) };

  const SESSION_SECRET = process.env.SESSION_SECRET || 'change-me';

  if (!getStore) {
    return { statusCode: 503, headers, body: JSON.stringify({ error: 'Storage unavailable — install @netlify/blobs.' }) };
  }

  let body;
  try { body = JSON.parse(event.body || '{}'); }
  catch { return { statusCode: 400, headers, body: JSON.stringify({ error: 'Invalid JSON.' }) }; }

  const { action, email, password, displayName } = body;

  // ── Input validation ────────────────────────────────────────────────────
  if (!email || typeof email !== 'string') {
    return { statusCode: 400, headers, body: JSON.stringify({ error: 'Email is required.' }) };
  }
  if (!password || typeof password !== 'string') {
    return { statusCode: 400, headers, body: JSON.stringify({ error: 'Password is required.' }) };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    return { statusCode: 400, headers, body: JSON.stringify({ error: 'Please enter a valid email address.' }) };
  }

  const store = getStore(STORE_NAME);
  const emailKey = `user:${email.toLowerCase().trim()}`;

  // ════════════════════════════════════════════════════════════════════════
  //  SIGN UP
  // ════════════════════════════════════════════════════════════════════════
  if (action === 'signup') {
    if (!displayName || typeof displayName !== 'string' || displayName.trim().length < 2) {
      return { statusCode: 400, headers, body: JSON.stringify({ error: 'Display name must be at least 2 characters.' }) };
    }
    if (password.length < 6) {
      return { statusCode: 400, headers, body: JSON.stringify({ error: 'Password must be at least 6 characters.' }) };
    }

    // Check for existing account
    let existing = null;
    try { existing = await store.get(emailKey, { type: 'json' }); } catch (_) {}
    if (existing) {
      return { statusCode: 409, headers, body: JSON.stringify({ error: 'An account with this email already exists. Sign in instead.' }) };
    }

    // Hash password
    const salt = crypto.randomBytes(16).toString('hex');
    const hash = crypto.pbkdf2Sync(password, salt, PBKDF2_ITER, 64, 'sha512').toString('hex');

    const user = {
      id:           crypto.randomBytes(8).toString('hex'),
      email:        email.toLowerCase().trim(),
      displayName:  displayName.trim(),
      passwordHash: hash,
      salt,
      provider:     'email',
      createdAt:    Date.now()
    };

    try {
      await store.setJSON(emailKey, user);
    } catch (e) {
      return { statusCode: 500, headers, body: JSON.stringify({ error: 'Could not save your account. Try again.' }) };
    }

    const token = buildToken(SESSION_SECRET, { provider: 'email', userId: user.id, username: user.displayName, avatar: null });
    return { statusCode: 200, headers, body: JSON.stringify({ token, username: user.displayName }) };
  }

  // ════════════════════════════════════════════════════════════════════════
  //  SIGN IN
  // ════════════════════════════════════════════════════════════════════════
  if (action === 'signin') {
    let user = null;
    try { user = await store.get(emailKey, { type: 'json' }); } catch (_) {}

    if (!user) {
      // Deliberate delay to slow brute-force
      await sleep(600);
      return { statusCode: 401, headers, body: JSON.stringify({ error: 'Invalid email or password.' }) };
    }

    const hash = crypto.pbkdf2Sync(password, user.salt, PBKDF2_ITER, 64, 'sha512').toString('hex');
    const match = crypto.timingSafeEqual(Buffer.from(hash), Buffer.from(user.passwordHash));

    if (!match) {
      await sleep(600);
      return { statusCode: 401, headers, body: JSON.stringify({ error: 'Invalid email or password.' }) };
    }

    const token = buildToken(SESSION_SECRET, { provider: 'email', userId: user.id, username: user.displayName, avatar: null });
    return { statusCode: 200, headers, body: JSON.stringify({ token, username: user.displayName }) };
  }

  return { statusCode: 400, headers, body: JSON.stringify({ error: `Unknown action: ${action}` }) };
};

// ── Helpers ───────────────────────────────────────────────────────────────

function buildToken(secret, claims) {
  const payload = Buffer.from(JSON.stringify({
    ...claims,
    iat: Date.now(),
    exp: Date.now() + 1000 * 60 * 60 * 24   // 24 h
  })).toString('base64url');
  const sig = crypto.createHmac('sha256', secret).update(payload).digest('hex');
  return `${payload}.${sig}`;
}

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }
