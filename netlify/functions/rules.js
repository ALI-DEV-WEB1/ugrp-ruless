/**
 * Netlify Function: rules
 *
 *  GET   /.netlify/functions/rules         → returns the latest rules + categories
 *  POST  /.netlify/functions/rules         → saves new rules + categories (admin only)
 *
 *  Persistence: Netlify Blobs (built-in, zero-config).
 *  Storage shape: { rules: [...], categories: [...] }
 *  Backward-compatible with the previous shape (a bare rules array).
 *
 *  If @netlify/blobs is unavailable in your build, the function still
 *  responds with empty arrays on GET so the frontend uses its bundled
 *  defaults (which is the safe fallback).
 */

const crypto = require('crypto');

let getStore = null;
try {
  ({ getStore } = require('@netlify/blobs'));
} catch (_) {
  getStore = null;
}

const STORE_NAME = 'underground-rp';
const KEY = 'rules.json';

function verifyToken(authHeader) {
  if (!authHeader || !authHeader.startsWith('Bearer ')) return false;
  const token = authHeader.slice('Bearer '.length);
  const [payload, sig] = token.split('.');
  if (!payload || !sig) return false;

  const ADMIN_SECRET = process.env.ADMIN_SECRET || 'change-me-in-production';
  const expected = crypto.createHmac('sha256', ADMIN_SECRET).update(payload).digest('base64url');

  // Constant-time comparison
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  if (!crypto.timingSafeEqual(a, b)) return false;

  // Check expiry
  try {
    const decoded = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    if (!decoded.exp || decoded.exp < Date.now()) return false;
    return true;
  } catch {
    return false;
  }
}

/* Normalise whatever is currently in the blob into { rules, categories, questions, safeZones, redZone }.
   Old saves were just an array of rules, or an object with rules+categories.
   We're backward-compatible with both. */
function normaliseStored(data) {
  if (Array.isArray(data)) {
    return { rules: data, categories: [], questions: [], safeZones: [], redZone: null };
  }
  if (data && typeof data === 'object') {
    return {
      rules:      Array.isArray(data.rules)      ? data.rules      : [],
      categories: Array.isArray(data.categories) ? data.categories : [],
      questions:  Array.isArray(data.questions)  ? data.questions  : [],
      safeZones:  Array.isArray(data.safeZones)  ? data.safeZones  : [],
      redZone:    (data.redZone && typeof data.redZone === 'object') ? data.redZone : null
    };
  }
  return { rules: [], categories: [], questions: [], safeZones: [], redZone: null };
}

exports.handler = async (event) => {
  const headers = {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS'
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 204, headers, body: '' };
  }

  // No blobs available → degrade gracefully
  if (!getStore) {
    if (event.httpMethod === 'GET') {
      return {
        statusCode: 200,
        headers,
        body: JSON.stringify({ rules: [], categories: [], questions: [], safeZones: [], redZone: null })
      };
    }
    return {
      statusCode: 503,
      headers,
      body: JSON.stringify({ error: 'Storage unavailable. Install @netlify/blobs.' })
    };
  }

  const store = getStore(STORE_NAME);

  // GET — return saved rules + categories + questions + safeZones + redZone
  if (event.httpMethod === 'GET') {
    try {
      const raw = await store.get(KEY, { type: 'json' });
      const { rules, categories, questions, safeZones, redZone } = normaliseStored(raw);
      return {
        statusCode: 200,
        headers,
        body: JSON.stringify({ rules, categories, questions, safeZones, redZone })
      };
    } catch (e) {
      return {
        statusCode: 200,
        headers,
        body: JSON.stringify({ rules: [], categories: [], questions: [], safeZones: [], redZone: null })
      };
    }
  }

  // POST — save rules + categories + questions + safeZones + redZone (auth required)
  if (event.httpMethod === 'POST') {
    if (!verifyToken(event.headers.authorization || event.headers.Authorization)) {
      return { statusCode: 401, headers, body: JSON.stringify({ error: 'Unauthorized' }) };
    }

    let body;
    try { body = JSON.parse(event.body || '{}'); }
    catch { return { statusCode: 400, headers, body: JSON.stringify({ error: 'Invalid JSON' }) }; }

    if (!Array.isArray(body.rules)) {
      return { statusCode: 400, headers, body: JSON.stringify({ error: 'rules must be an array' }) };
    }
    if (body.categories !== undefined && !Array.isArray(body.categories)) {
      return { statusCode: 400, headers, body: JSON.stringify({ error: 'categories must be an array' }) };
    }
    if (body.questions !== undefined && !Array.isArray(body.questions)) {
      return { statusCode: 400, headers, body: JSON.stringify({ error: 'questions must be an array' }) };
    }
    if (body.safeZones !== undefined && !Array.isArray(body.safeZones)) {
      return { statusCode: 400, headers, body: JSON.stringify({ error: 'safeZones must be an array' }) };
    }
    // redZone may be a single object or explicit null (to clear it).
    if (body.redZone !== undefined && body.redZone !== null && typeof body.redZone !== 'object') {
      return { statusCode: 400, headers, body: JSON.stringify({ error: 'redZone must be an object or null' }) };
    }

    // Merge with what's already stored so a malformed payload can't wipe one side.
    let existing = { rules: [], categories: [], questions: [], safeZones: [], redZone: null };
    try {
      const raw = await store.get(KEY, { type: 'json' });
      existing = normaliseStored(raw);
    } catch (_) { /* first write */ }

    const payload = {
      rules:      body.rules,
      categories: Array.isArray(body.categories) ? body.categories : existing.categories,
      questions:  Array.isArray(body.questions)  ? body.questions  : existing.questions,
      safeZones:  Array.isArray(body.safeZones)  ? body.safeZones  : existing.safeZones,
      redZone:    (body.redZone !== undefined) ? body.redZone : existing.redZone
    };

    try {
      await store.setJSON(KEY, payload);
      return {
        statusCode: 200,
        headers,
        body: JSON.stringify({
          ok: true,
          ruleCount:      payload.rules.length,
          categoryCount:  payload.categories.length,
          questionCount:  payload.questions.length,
          safeZoneCount:  payload.safeZones.length,
          hasRedZone:     !!payload.redZone
        })
      };
    } catch (e) {
      return {
        statusCode: 500,
        headers,
        body: JSON.stringify({ error: 'Failed to save', detail: String(e) })
      };
    }
  }

  return { statusCode: 405, headers, body: JSON.stringify({ error: 'Method not allowed' }) };
};
