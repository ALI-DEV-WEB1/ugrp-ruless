/**
 * Netlify Function: admin-login
 * POST { code }  →  { token }
 *
 * Compares the provided code against the ADMIN_CODE environment variable
 * set in the Netlify dashboard.  Returns a short-lived signed token.
 *
 * IMPORTANT: set ADMIN_CODE in Netlify → Site settings → Environment variables.
 * Also set ADMIN_SECRET to any long random string for token signing.
 */

const crypto = require('crypto');

exports.handler = async (event) => {
  // CORS for safety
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

  const ADMIN_CODE = process.env.ADMIN_CODE;
  const ADMIN_SECRET = process.env.ADMIN_SECRET || 'change-me-in-production';

  if (!ADMIN_CODE) {
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: 'Server misconfigured: ADMIN_CODE not set.' })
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
  const expected = Buffer.from(ADMIN_CODE, 'utf8');
  const match =
    provided.length === expected.length &&
    crypto.timingSafeEqual(provided, expected);

  if (!match) {
    // Small artificial delay to discourage brute force
    await new Promise(r => setTimeout(r, 600));
    return { statusCode: 401, headers, body: JSON.stringify({ error: 'Unauthorized' }) };
  }

  // Build a simple signed token: {payload}.{hmac}
  const payload = Buffer.from(JSON.stringify({
    iat: Date.now(),
    exp: Date.now() + 1000 * 60 * 60 * 4   // 4 hours
  })).toString('base64url');

  const sig = crypto.createHmac('sha256', ADMIN_SECRET).update(payload).digest('base64url');
  const token = `${payload}.${sig}`;

  return { statusCode: 200, headers, body: JSON.stringify({ token }) };
};
