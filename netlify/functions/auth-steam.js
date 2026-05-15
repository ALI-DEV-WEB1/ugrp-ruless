/**
 * Netlify Function: auth-steam
 *
 * Handles the Steam OpenID 2.0 callback.
 *
 * Flow:
 *   1. User clicks "Login with Steam" on the site.
 *   2. Client redirects to Steam's OpenID endpoint (built by auth.js).
 *   3. After login, Steam redirects back to /auth/steam?openid.xxx=...
 *   4. This function validates the OpenID response with Steam's server.
 *   5. Fetches the user's Steam profile via the Web API.
 *   6. Creates a signed session token and redirects to /#?session=<token>.
 *
 * Required Netlify env vars:
 *   STEAM_API_KEY   — from https://steamcommunity.com/dev/apikey
 *   SITE_URL        — e.g. https://ugrp-ruless.netlify.app (no trailing slash)
 *   SESSION_SECRET  — shared with auth-discord (same random string)
 */

const crypto = require('crypto');

const STEAM_OPENID_URL    = 'https://steamcommunity.com/openid/login';
const STEAM_API_PROFILE   = 'https://api.steampowered.com/ISteamUser/GetPlayerSummaries/v2/';
const STEAM_ID_PATTERN    = /^https:\/\/steamcommunity\.com\/openid\/id\/(\d{15,25})$/;

exports.handler = async (event) => {
  const steamApiKey    = process.env.STEAM_API_KEY;
  const siteUrl        = (process.env.SITE_URL || '').replace(/\/$/, '');
  const sessionSecret  = process.env.SESSION_SECRET || 'change-me';

  if (!steamApiKey || !siteUrl) {
    return errorRedirect(siteUrl, 'steam_misconfigured');
  }

  const params = event.queryStringParameters || {};

  // Steam signals a cancelled login like this:
  if (params['openid.mode'] === 'cancel') {
    return errorRedirect(siteUrl, 'steam_cancelled');
  }

  // 1. Validate the OpenID response by replaying it back to Steam's endpoint
  //    with openid.mode = check_authentication.
  const claimedId = params['openid.claimed_id'] || params['openid.identity'] || '';
  const match     = STEAM_ID_PATTERN.exec(claimedId);
  if (!match) {
    return errorRedirect(siteUrl, 'steam_invalid_identity');
  }
  const steamId64 = match[1];

  // Build the verification payload: copy all openid.* params but override mode.
  const verifyParams = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) {
    if (k.startsWith('openid.')) {
      verifyParams.set(k, k === 'openid.mode' ? 'check_authentication' : v);
    }
  }
  // Steam requires ns field even for check_authentication
  if (!verifyParams.has('openid.ns')) {
    verifyParams.set('openid.ns', 'http://specs.openid.net/auth/2.0');
  }

  let verifyBody;
  try {
    const res = await fetch(STEAM_OPENID_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: verifyParams.toString()
    });
    verifyBody = await res.text();
  } catch (e) {
    return errorRedirect(siteUrl, 'steam_verify_failed');
  }

  if (!verifyBody.includes('is_valid:true')) {
    return errorRedirect(siteUrl, 'steam_invalid_signature');
  }

  // 2. Fetch Steam profile
  let player;
  try {
    const url = `${STEAM_API_PROFILE}?key=${steamApiKey}&steamids=${steamId64}&format=json`;
    const res = await fetch(url);
    const json = await res.json();
    player = json?.response?.players?.[0];
  } catch (e) {
    return errorRedirect(siteUrl, 'steam_profile_failed');
  }

  if (!player) {
    return errorRedirect(siteUrl, 'steam_profile_not_found');
  }

  // 3. Build signed session token
  const sessionToken = buildSessionToken(sessionSecret, {
    provider: 'steam',
    userId:   steamId64,
    username: player.personaname || steamId64,
    avatar:   player.avatarmedium || player.avatar || null
  });

  return {
    statusCode: 302,
    headers: {
      Location: `${siteUrl}/?session=${encodeURIComponent(sessionToken)}`,
      'Cache-Control': 'no-store'
    },
    body: ''
  };
};

// ── Helpers ──────────────────────────────────────────────────────────────────

function hmac(secret, value) {
  return crypto.createHmac('sha256', secret).update(value).digest('hex');
}

function buildSessionToken(secret, claims) {
  const payload = Buffer.from(JSON.stringify({
    ...claims,
    iat: Date.now(),
    exp: Date.now() + 1000 * 60 * 60 * 24   // 24 h
  })).toString('base64url');

  const sig = hmac(secret, payload);
  return `${payload}.${sig}`;
}

function errorRedirect(siteUrl, reason) {
  return {
    statusCode: 302,
    headers: {
      Location: `${(siteUrl || '')}/?login_error=${reason}`,
      'Cache-Control': 'no-store'
    },
    body: ''
  };
}
