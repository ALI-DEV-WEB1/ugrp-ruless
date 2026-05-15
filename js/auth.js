/* ============================================================
   UNDERGROUND RP — LOGIN GATE (auth.js)  build v13
   ============================================================ */

const Auth = (() => {
  const SESSION_KEY = 'ug_session';
  const SITE_URL    = window.location.origin;

  function init() {
    handleOAuthReturn();
    const session = loadSession();
    if (session) { injectUserBadge(session); return; }
    document.documentElement.style.overflow = 'hidden';
    injectLoginGate();
  }

  function logout() {
    localStorage.removeItem(SESSION_KEY);
    sessionStorage.removeItem('ug_admin_token');
    sessionStorage.removeItem('ug_staff_token');
    window.location.href = window.location.pathname;
  }

  function isAuthed() { return !!loadSession(); }

  /* ── Session ── */
  function loadSession() {
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      if (!raw) return null;
      const s = JSON.parse(raw);
      if (!s.exp || Date.now() > s.exp) { localStorage.removeItem(SESSION_KEY); return null; }
      return s;
    } catch (_) { return null; }
  }

  function saveSession(tokenStr) {
    try {
      const [p64] = tokenStr.split('.');
      const b64   = p64.replace(/-/g, '+').replace(/_/g, '/');
      const pad   = b64.padEnd(b64.length + (4 - b64.length % 4) % 4, '=');
      const pl    = JSON.parse(atob(pad));
      localStorage.setItem(SESSION_KEY, JSON.stringify({
        token: tokenStr, provider: pl.provider, userId: pl.userId,
        username: pl.username, avatar: pl.avatar, exp: pl.exp
      }));
      return pl;
    } catch (e) { console.error('[Auth] token parse:', e); return null; }
  }

  /* ── OAuth return ── */
  function handleOAuthReturn() {
    const sp  = new URLSearchParams(window.location.search);
    const tok = sp.get('session'), err = sp.get('login_error');
    if (tok || err) history.replaceState(null, '', window.location.pathname + window.location.hash);
    if (tok) { if (!saveSession(tok)) window.__authError = 'token_parse_failed'; }
    else if (err) window.__authError = err;
  }

  /* ── OAuth URLs ── */
  function buildDiscordUrl() {
    const id = document.querySelector('meta[name="ug-discord-client-id"]')?.content || '';
    if (!id) return null;
    const state = Array.from(crypto.getRandomValues(new Uint8Array(16))).map(b=>b.toString(16).padStart(2,'0')).join('');
    sessionStorage.setItem('ug_oauth_state', state);
    return 'https://discord.com/oauth2/authorize?' + new URLSearchParams({
      client_id: id, redirect_uri: `${SITE_URL}/auth/discord`,
      response_type: 'code', scope: 'identify', state
    });
  }

  function buildSteamUrl() {
    const r = encodeURIComponent(`${SITE_URL}/auth/steam`), realm = encodeURIComponent(SITE_URL);
    return 'https://steamcommunity.com/openid/login?openid.ns=http%3A%2F%2Fspecs.openid.net%2Fauth%2F2.0'
      + '&openid.mode=checkid_setup&openid.identity=http%3A%2F%2Fspecs.openid.net%2Fauth%2F2.0%2Fidentifier_select'
      + '&openid.claimed_id=http%3A%2F%2Fspecs.openid.net%2Fauth%2F2.0%2Fidentifier_select'
      + `&openid.return_to=${r}&openid.realm=${realm}`;
  }

  /* ── Login gate ── */
  function injectLoginGate() {
    const dUrl = buildDiscordUrl(), sUrl = buildSteamUrl();
    const errMsg = formatError(window.__authError);
    delete window.__authError;

    const discordBtn = dUrl
      ? `<a class="lg-btn lg-btn-discord" href="${dUrl}"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M20.317 4.369A19.79 19.79 0 0 0 16.558 3.2a.07.07 0 0 0-.073.034c-.213.378-.444.872-.608 1.255a18.27 18.27 0 0 0-5.487 0 12.6 12.6 0 0 0-.617-1.255.073.073 0 0 0-.074-.034 19.736 19.736 0 0 0-3.759 1.169.067.067 0 0 0-.031.027C2.146 8.045 1.503 11.6 1.821 15.111a.082.082 0 0 0 .031.056 19.92 19.92 0 0 0 5.993 3.029.073.073 0 0 0 .079-.026c.462-.63.873-1.295 1.226-1.994a.072.072 0 0 0-.039-.1 13.114 13.114 0 0 1-1.872-.892.073.073 0 0 1-.007-.121c.126-.094.252-.192.372-.291a.07.07 0 0 1 .074-.01c3.927 1.793 8.18 1.793 12.061 0a.07.07 0 0 1 .075.009c.12.099.246.198.373.292a.073.073 0 0 1-.006.121c-.598.349-1.22.645-1.873.891a.073.073 0 0 0-.038.101c.36.698.772 1.363 1.225 1.993a.072.072 0 0 0 .079.027 19.86 19.86 0 0 0 6.002-3.029.073.073 0 0 0 .031-.055c.5-4.054-.838-7.583-3.548-10.715a.058.058 0 0 0-.03-.028zM8.02 13.331c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.955 2.418-2.157 2.418zm7.974 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/></svg><span>Discord</span></a>`
      : `<div class="lg-btn lg-btn-discord lg-btn-off"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M20.317 4.369A19.79 19.79 0 0 0 16.558 3.2a.07.07 0 0 0-.073.034c-.213.378-.444.872-.608 1.255a18.27 18.27 0 0 0-5.487 0 12.6 12.6 0 0 0-.617-1.255.073.073 0 0 0-.074-.034 19.736 19.736 0 0 0-3.759 1.169.067.067 0 0 0-.031.027C2.146 8.045 1.503 11.6 1.821 15.111a.082.082 0 0 0 .031.056 19.92 19.92 0 0 0 5.993 3.029.073.073 0 0 0 .079-.026c.462-.63.873-1.295 1.226-1.994a.072.072 0 0 0-.039-.1 13.114 13.114 0 0 1-1.872-.892.073.073 0 0 1-.007-.121c.126-.094.252-.192.372-.291a.07.07 0 0 1 .074-.01c3.927 1.793 8.18 1.793 12.061 0a.07.07 0 0 1 .075.009c.12.099.246.198.373.292a.073.073 0 0 1-.006.121c-.598.349-1.22.645-1.873.891a.073.073 0 0 0-.038.101c.36.698.772 1.363 1.225 1.993a.072.072 0 0 0 .079.027 19.86 19.86 0 0 0 6.002-3.029.073.073 0 0 0 .031-.055c.5-4.054-.838-7.583-3.548-10.715a.058.058 0 0 0-.03-.028zM8.02 13.331c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.955 2.418-2.157 2.418zm7.974 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/></svg><span>Discord</span></div>`;

    const gate = document.createElement('div');
    gate.id = 'login-gate';
    gate.innerHTML = `
<div class="lg-bg"></div>
<div class="lg-card">
  <div class="lg-logo"><img src="assets/UG-logo.png" alt="Underground RP"></div>
  <div class="lg-tag">UNDERGROUND RP</div>
  <div class="lg-tabs" role="tablist">
    <button class="lg-tab lg-tab-active" data-tab="signin"  role="tab">Sign In</button>
    <button class="lg-tab"               data-tab="signup"  role="tab">Create Account</button>
  </div>
  ${errMsg ? `<div class="lg-error-banner">${errMsg}</div>` : ''}
  <div class="lg-oauth">
    ${discordBtn}
    <a class="lg-btn lg-btn-steam" href="${sUrl}">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M11.979 0C5.678 0 .511 4.86.022 11.037l6.432 2.658c.545-.371 1.203-.59 1.912-.59.063 0 .125.004.188.006l2.861-4.142V8.91c0-2.495 2.028-4.524 4.524-4.524 2.494 0 4.524 2.031 4.524 4.527s-2.03 4.525-4.524 4.525h-.105l-4.076 2.911c0 .052.004.105.004.159 0 1.875-1.515 3.396-3.39 3.396-1.635 0-3.016-1.173-3.331-2.727L.436 15.27C1.862 20.307 6.486 24 11.979 24c6.627 0 11.999-5.373 11.999-12S18.606 0 11.979 0zM7.54 18.21l-1.473-.61c.262.543.714.999 1.314 1.25 1.297.539 2.793-.076 3.332-1.375.263-.63.264-1.319.005-1.949s-.75-1.121-1.377-1.383c-.624-.26-1.29-.249-1.878-.03l1.523.63c.956.4 1.409 1.5 1.009 2.455-.397.957-1.497 1.41-2.455 1.012H7.54zm11.415-9.303c0-1.662-1.353-3.015-3.015-3.015-1.665 0-3.015 1.353-3.015 3.015 0 1.665 1.35 3.015 3.015 3.015 1.663 0 3.015-1.35 3.015-3.015zm-5.273-.005c0-1.252 1.013-2.266 2.265-2.266 1.249 0 2.266 1.014 2.266 2.266 0 1.251-1.017 2.265-2.266 2.265-1.252 0-2.265-1.014-2.265-2.265z"/></svg>
      <span>Steam</span>
    </a>
  </div>
  <div class="lg-divider"><span>OR</span></div>

  <form id="lg-form-signin" class="lg-form">
    <div class="lg-field"><label>Email</label><input id="lg-si-email" type="email" placeholder="your@email.com" autocomplete="email" required></div>
    <div class="lg-field"><label>Password</label><input id="lg-si-pwd" type="password" placeholder="••••••••" autocomplete="current-password" required></div>
    <div class="lg-form-error" id="lg-si-err"></div>
    <button class="lg-submit" type="submit" id="lg-si-btn">
      <span class="lg-submit-label">Sign In</span>
      <span class="lg-submit-spin" hidden><svg width="18" height="18" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2.5" stroke-dasharray="44" stroke-dashoffset="22" stroke-linecap="round"><animateTransform attributeName="transform" type="rotate" from="0 12 12" to="360 12 12" dur=".75s" repeatCount="indefinite"/></circle></svg></span>
    </button>
  </form>

  <form id="lg-form-signup" class="lg-form" hidden>
    <div class="lg-field"><label>Display Name</label><input id="lg-su-name" type="text" placeholder="Your in-game name" autocomplete="nickname" maxlength="32" required></div>
    <div class="lg-field"><label>Email</label><input id="lg-su-email" type="email" placeholder="your@email.com" autocomplete="email" required></div>
    <div class="lg-field">
      <label>Password <span class="lg-hint">min. 6 characters</span></label>
      <input id="lg-su-pwd" type="password" placeholder="••••••••" autocomplete="new-password" minlength="6" required>
    </div>
    <div class="lg-form-error" id="lg-su-err"></div>
    <button class="lg-submit" type="submit" id="lg-su-btn">
      <span class="lg-submit-label">Create Account</span>
      <span class="lg-submit-spin" hidden><svg width="18" height="18" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2.5" stroke-dasharray="44" stroke-dashoffset="22" stroke-linecap="round"><animateTransform attributeName="transform" type="rotate" from="0 12 12" to="360 12 12" dur=".75s" repeatCount="indefinite"/></circle></svg></span>
    </button>
  </form>

  <p class="lg-fine">By signing in you agree to Underground RP server rules. Your info is used for authentication only.</p>
</div>`;

    document.body.insertBefore(gate, document.body.firstChild);
    requestAnimationFrame(() => requestAnimationFrame(() => gate.classList.add('lg-visible')));

    gate.querySelectorAll('.lg-tab').forEach(t => t.addEventListener('click', () => switchTab(t.dataset.tab)));
    document.getElementById('lg-form-signin').addEventListener('submit', onSignIn);
    document.getElementById('lg-form-signup').addEventListener('submit', onSignUp);
  }

  function switchTab(tab) {
    document.querySelectorAll('.lg-tab').forEach(t => t.classList.toggle('lg-tab-active', t.dataset.tab === tab));
    document.getElementById('lg-form-signin').hidden = tab !== 'signin';
    document.getElementById('lg-form-signup').hidden = tab !== 'signup';
    document.getElementById('lg-si-err').textContent = '';
    document.getElementById('lg-su-err').textContent = '';
  }

  /* ── Email forms ── */
  async function onSignIn(e) {
    e.preventDefault();
    const errEl = document.getElementById('lg-si-err');
    const btn   = document.getElementById('lg-si-btn');
    errEl.textContent = '';
    setLoading(btn, true);
    try {
      const res  = await fetch('/auth/email', { method:'POST', headers:{'Content-Type':'application/json'},
        body: JSON.stringify({ action:'signin', email: document.getElementById('lg-si-email').value.trim(), password: document.getElementById('lg-si-pwd').value }) });
      const json = await res.json();
      if (!res.ok) { errEl.textContent = json.error || 'Sign in failed.'; return; }
      finishEmailAuth(json.token, errEl);
    } catch (_) { errEl.textContent = 'Network error. Try again.'; }
    finally { setLoading(btn, false); }
  }

  async function onSignUp(e) {
    e.preventDefault();
    const errEl = document.getElementById('lg-su-err');
    const btn   = document.getElementById('lg-su-btn');
    const name  = document.getElementById('lg-su-name').value.trim();
    const pwd   = document.getElementById('lg-su-pwd').value;
    errEl.textContent = '';
    if (name.length < 2) { errEl.textContent = 'Display name must be at least 2 characters.'; return; }
    if (pwd.length  < 6) { errEl.textContent = 'Password must be at least 6 characters.'; return; }
    setLoading(btn, true);
    try {
      const res  = await fetch('/auth/email', { method:'POST', headers:{'Content-Type':'application/json'},
        body: JSON.stringify({ action:'signup', email: document.getElementById('lg-su-email').value.trim(), password: pwd, displayName: name }) });
      const json = await res.json();
      if (!res.ok) {
        errEl.textContent = json.error || 'Could not create account.';
        if (res.status === 409) switchTab('signin');
        return;
      }
      finishEmailAuth(json.token, errEl);
    } catch (_) { errEl.textContent = 'Network error. Try again.'; }
    finally { setLoading(btn, false); }
  }

  function finishEmailAuth(token, errEl) {
    const claims = saveSession(token);
    if (claims) {
      document.getElementById('login-gate').remove();
      document.documentElement.style.overflow = '';
      injectUserBadge(loadSession());
    } else {
      errEl.textContent = 'Session error. Please try again.';
    }
  }

  function setLoading(btn, on) {
    btn.disabled = on;
    btn.querySelector('.lg-submit-label').hidden = on;
    btn.querySelector('.lg-submit-spin').hidden  = !on;
  }

  /* ── User badge ── */
  function injectUserBadge(session) {
    if (!session) return;
    const inject = () => {
      const nav = document.querySelector('.nav-inner');
      if (!nav) return;
      const badge = document.createElement('div');
      badge.className = 'user-badge';
      badge.innerHTML = `
        ${session.avatar
          ? `<img class="user-badge-avatar" src="${session.avatar}" alt="" loading="lazy">`
          : `<div class="user-badge-avatar user-badge-avatar-placeholder">${escHtml((session.username||'?')[0].toUpperCase())}</div>`}
        <span class="user-badge-name">${escHtml(session.username||'Player')}</span>
        <button class="user-badge-logout clickable" id="user-logout" title="Sign out">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            <polyline points="16 17 21 12 16 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <line x1="21" y1="12" x2="9" y2="12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          </svg>
        </button>`;
      nav.appendChild(badge);
      document.getElementById('user-logout').addEventListener('click', () => { if (confirm('Sign out?')) logout(); });
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', inject);
    else inject();
  }

  /* ── Helpers ── */
  const ERRORS = {
    token_parse_failed:      'Login succeeded but session could not be saved. Try again.',
    discord_denied:          'Discord login cancelled.',
    discord_misconfigured:   'Discord login not configured.',
    discord_csrf:            'Security check failed. Please try again.',
    discord_token_invalid:   'Discord token invalid. Try again.',
    steam_cancelled:         'Steam login cancelled.',
    steam_misconfigured:     'Steam login not configured. Use Discord or email.',
    steam_invalid_identity:  'Steam identity unrecognised. Try again.',
    steam_invalid_signature: 'Steam signature failed. Try again.'
  };
  function formatError(c) { return c ? (ERRORS[c] || `Error: ${escHtml(c)}`) : ''; }
  function escHtml(s) {
    return String(s||'').replace(/[&<>"']/g, m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
  }

  return { init, logout, isAuthed };
})();

Auth.init();
