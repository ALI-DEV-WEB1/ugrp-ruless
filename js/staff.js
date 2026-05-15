/* ============================================================
   UNDERGROUND RP — STAFF MENU
   - Mirrors the admin module: a separate code (STAFF_CODE env
     var on Netlify, or a meta-tag fallback for local dev) gates
     a small "Staff Menu" panel.
   - The only thing inside the Staff Menu right now is the RP
     readiness exam — the exam page is unreachable without a
     valid staff session.
   ============================================================ */

const Staff = (() => {
  const SESSION_KEY = 'ug_staff_token';
  const API_LOGIN   = '/.netlify/functions/staff-login';

  let token = null;

  function init() {
    token = sessionStorage.getItem(SESSION_KEY);

    const linkBtn = document.getElementById('staff-link-home');
    if (linkBtn) {
      linkBtn.addEventListener('click', e => {
        e.preventDefault();
        if (token) openPanel(); else openLogin();
      });
    }

    const form = document.getElementById('staff-login-form');
    if (form) form.addEventListener('submit', onLogin);

    const logoutBtn = document.getElementById('staff-logout');
    if (logoutBtn) logoutBtn.addEventListener('click', logout);

    const openExamBtn = document.getElementById('staff-open-exam');
    if (openExamBtn) openExamBtn.addEventListener('click', () => {
      closePanel();
      // The page router in app.js will let #exam through because the
      // staff token is now in sessionStorage.
      if (window.App && typeof window.App.showPage === 'function') {
        window.App.showPage('exam');
      } else {
        location.hash = '#exam';
      }
    });

    // Re-use the global close-modal wiring set up by admin.js — every
    // [data-close-modal] click closes any open modal.
  }

  function isAuthed() {
    return !!sessionStorage.getItem(SESSION_KEY);
  }

  function openLogin() {
    const m = document.getElementById('staff-login-modal');
    if (!m) return;
    m.classList.add('open');
    const inp = document.getElementById('staff-code-input');
    if (inp) {
      inp.value = '';
      setTimeout(() => inp.focus(), 100);
    }
    const err = document.getElementById('staff-err');
    if (err) err.textContent = '';
  }

  function closeAllModals() {
    document.querySelectorAll('.modal-bg').forEach(m => m.classList.remove('open'));
  }

  function openPanel() {
    document.getElementById('staff-panel').classList.add('open');
  }

  function closePanel() {
    document.getElementById('staff-panel').classList.remove('open');
  }

  async function onLogin(e) {
    e.preventDefault();
    const code = document.getElementById('staff-code-input').value.trim();
    const errEl = document.getElementById('staff-err');
    errEl.textContent = '';
    if (!code) return;

    try {
      const r = await fetch(API_LOGIN, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code })
      });

      if (r.ok) {
        const json = await r.json();
        token = json.token;
        sessionStorage.setItem(SESSION_KEY, token);
        closeAllModals();
        openPanel();
        return;
      }

      let serverMsg = '';
      try {
        const errJson = await r.json();
        serverMsg = errJson.error || '';
      } catch (_) { /* not JSON */ }

      // Local-dev fallback: function not deployed (404) + meta tag set
      const metaCode = document.querySelector('meta[name="ug-dev-staff-code"]');
      if (r.status === 404 && metaCode && metaCode.content && code === metaCode.content) {
        token = 'devstaff-' + Date.now();
        sessionStorage.setItem(SESSION_KEY, token);
        closeAllModals();
        openPanel();
        return;
      }

      if (r.status === 500 && /STAFF_CODE/i.test(serverMsg)) {
        errEl.textContent = 'Server misconfigured: set STAFF_CODE in Netlify env vars.';
      } else if (r.status === 404) {
        errEl.textContent = 'Login function not found — is the site deployed to Netlify?';
      } else if (r.status === 401) {
        errEl.textContent = I18N.pick(window.UG_DATA.ui.staff.wrong);
      } else {
        errEl.textContent = (serverMsg || I18N.pick(window.UG_DATA.ui.staff.wrong))
                          + ' (HTTP ' + r.status + ')';
      }
    } catch (err) {
      errEl.textContent = 'Network error: ' + (err.message || err);
    }
  }

  function logout() {
    token = null;
    sessionStorage.removeItem(SESSION_KEY);
    closePanel();
    // If the user is currently on the exam page, kick them back to home.
    if ((location.hash || '').replace('#', '') === 'exam') {
      if (window.App && typeof window.App.showPage === 'function') {
        window.App.showPage('home');
      } else {
        location.hash = '#home';
      }
    }
  }

  return { init, isAuthed, openLogin };
})();

document.addEventListener('DOMContentLoaded', Staff.init);
