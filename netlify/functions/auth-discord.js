/**
 * Netlify Function: auth-discord
 *
 * Handles the Discord OAuth2 callback.
 *
 * Flow:
 *   1. User clicks "Login with Discord" on the site.
 *   2. Client redirects to Discord authorize URL (built by auth.js).
 *   3. Discord redirects back to /auth/discord?code=xxx&state=yyy.
 *   4. This function exchanges the code for an access token.
 *   5. Fetches the user's Discord profile (/users/@me).
 *   6. Creates a signed session token and redirects to /#?session=<token>.
 *   7. auth.js on the client reads the token, stores it, removes it from URL.
 *
 * Required Netlify env vars:
 *   DISCORD_CLIENT_ID      — from https://discord.com/developers/applications
 *   DISCORD_CLIENT_SECRET  — from the same app
 *   SITE_URL               — e.g. https://ugrp-ruless.netlify.app (no trailing slash)
 *   SESSION_SECRET         — any long random string (openssl rand -hex 48)
 */

const crypto = require('crypto');

const DISCORD_API = 'https://discord.com/api/v10';

exports.handler = async (event) => {
  const clientId     = process.env.DISCORD_CLIENT_ID;
  const clientSecret = process.env.DISCORD_CLIENT_SECRET;
  const siteUrl      = (process.env.SITE_URL || '').replace(/\/$/, '');
  const sessionSecret = process.env.SESSION_SECRET || 'change-me';

  // Misc guard: make sure env vars are set
  if (!clientId || !clientSecret || !siteUrl) {
    return errorRedirect(siteUrl, 'discord_misconfigured');
  }

  const { code, state, error } = event.queryStringParameters || {};

  // Discord reported an error (user denied, etc.)
  if (error) {
    return errorRedirect(siteUrl, 'discord_denied');
  }

  if (!code) {
    return errorRedirect(siteUrl, 'discord_no_code');
  }

  // Basic presence check — Discord's redirect_uri whitelist already prevents
  // CSRF (an attacker can't redirect to their own domain). We just make sure
  // state is non-empty to guard against accidental replays.
  if (!state) {
    return errorRedirect(siteUrl, 'discord_csrf');
  }

  const redirectUri = `${siteUrl}/auth/discord`;

  // 1. Exchange code for tokens
  let tokenData;
  try {
    const res = await fetch(`${DISCORD_API}/oauth2/token`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        client_id:     clientId,
        client_secret: clientSecret,
        grant_type:    'authorization_code',
        code,
        redirect_uri:  redirectUri
      })
    });
    tokenData = await res.json();
  } catch (e) {
    return errorRedirect(siteUrl, 'discord_token_fetch_failed');
  }

  if (!tokenData.access_token) {
    return errorRedirect(siteUrl, 'discord_token_invalid');
  }

  // 2. Fetch user profile
  let user;
  try {
    const res = await fetch(`${DISCORD_API}/users/@me`, {
      headers: { Authorization: `Bearer ${tokenData.access_token}` }
    });
    user = await res.json();
  } catch (e) {
    return errorRedirect(siteUrl, 'discord_profile_failed');
  }

  if (!user || !user.id) {
    return errorRedirect(siteUrl, 'discord_profile_invalid');
  }

  // 3. Build a signed session token
  const sessionToken = buildSessionToken(sessionSecret, {
    provider: 'discord',
    userId:   user.id,
    username: user.global_name || user.username || user.id,
    avatar:   user.avatar
      ? `https://cdn.discordapp.com/avatars/${user.id}/${user.avatar}.png?size=128`
      : null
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

/**
 * Build a compact signed token: base64url(payload) + "." + hmac(secret, payload).
 * Expires in 24 hours. The client sends this in the Authorization header if it
 * ever needs to call a protected function (e.g. future member-only API).
 */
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
  const base = siteUrl || '';
  return {
    statusCode: 302,
    headers: {
      Location: `${base}/?login_error=${reason}`,
      'Cache-Control': 'no-store'
    },
    body: ''
  };
}
