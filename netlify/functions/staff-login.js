/**
 * Netlify Function: staff-login
 * POST { code }  →  { token }
 *
 * Compares the provided code against the STAFF_CODE environment variable
 * set in the Netlify dashboard. Returns a short-lived signed token that
 * the frontend keeps in sessionStorage (key: ug_staff_token).
 *
 * IMPORTANT: set STAFF_CODE in Netlify → Site settings → Environment variables.
 * Also set ADMIN_SECRET to any long random string for token signing
 * (the same secret used by admin-login — kept in one place).
 */

const crypto = require('crypto');

exports.handler = async (event) => {
  const headers = {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Allow-Methods': 'POST, OPTIONS'
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 204, headers, body: '' };
  }

  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, headers, body: JSON.stringify({ error: 'Method not allowed' }) };
  }

  const STAFF_CODE = process.env.STAFF_CODE;
  const ADMIN_SECRET = process.env.ADMIN_SECRET || 'change-me-in-production';

  if (!STAFF_CODE) {
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: 'Server misconfigured: STAFF_CODE not set.' })
    };
  }

  let body;
  try {
    body = JSON.parse(event.body || '{}');
  } catch {
    return { statusCode: 400, headers, body: JSON.stringify({ error: 'Invalid JSON' }) };
  }

  const { code } = body;

  // Constant-time compare to resist timing attacks
  const provided = Buffer.from(String(code || ''), 'utf8');
  const expected = Buffer.from(STAFF_CODE, 'utf8');
  const match =
    provided.length === expected.length &&
    crypto.timingSafeEqual(provided, expected);

  if (!match) {
    await new Promise(r => setTimeout(r, 600));
    return { statusCode: 401, headers, body: JSON.stringify({ error: 'Unauthorized' }) };
  }

  // Signed token: {payload}.{hmac}. Payload carries a "staff" role so admin
  // endpoints (which expect an admin token) won't accept it by accident.
  const payload = Buffer.from(JSON.stringify({
    role: 'staff',
    iat: Date.now(),
    exp: Date.now() + 1000 * 60 * 60 * 8   // 8 hours
  })).toString('base64url');

  const sig = crypto.createHmac('sha256', ADMIN_SECRET).update(payload).digest('base64url');
  const token = `${payload}.${sig}`;

  return { statusCode: 200, headers, body: JSON.stringify({ token }) };
};
