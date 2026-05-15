/* ============================================================
   UNDERGROUND RP — ADMIN PANEL (build v2)
   - Auth via Netlify Function (compares against env var)
   - Token kept in sessionStorage (short-lived)
   - CRUD on rules, categories, and exam questions
   - Falls back to localStorage if no backend deployed
   ============================================================ */

const Admin = (() => {
  const SESSION_KEY      = 'ug_admin_token';
  const RULES_STORE_KEY  = 'ug_rules_override';        // localStorage fallback (rules)
  const CATS_STORE_KEY   = 'ug_categories_override';   // localStorage (categories)
  const Q_STORE_KEY      = 'ug_questions_override';    // localStorage (exam questions)
  const SZ_STORE_KEY     = 'ug_safezones_override';    // localStorage (safe zones)
  const RZ_STORE_KEY     = 'ug_redzone_override';      // localStorage (red zone)
  const API_LOGIN        = '/.netlify/functions/admin-login';
  const API_RULES        = '/.netlify/functions/rules';

  let token = null;
  let editing = null;         // id of rule currently in edit mode
  let editingCatId = null;    // id of category currently in modal (null = new)
  let editingQ = null;        // id of exam question currently in edit mode
  let editingSz = null;       // id of safe zone currently in edit mode
  let adminCat = 'all';       // selected category filter in the admin rules list
  let adminQuery = '';        // search string in admin rules list
  let adminQQuery = '';       // search string in admin questions list
  let adminSzQuery = '';      // search string in admin safe zones list

  function init() {
    token = sessionStorage.getItem(SESSION_KEY);

    // Load any locally overridden rules (so admin edits persist
    // even without a backend deployed yet).
    const localRules = localStorage.getItem(RULES_STORE_KEY);
    if (localRules) {
      try {
        const parsed = JSON.parse(localRules);
        if (Array.isArray(parsed) && parsed.length) {
          window.UG_DATA.rules = parsed;
        }
      } catch (_) {}
    }

    // Load any locally overridden categories
    const localCats = localStorage.getItem(CATS_STORE_KEY);
    if (localCats) {
      try {
        const parsed = JSON.parse(localCats);
        if (Array.isArray(parsed) && parsed.length) {
          window.UG_DATA.categories = parsed;
        }
      } catch (_) {}
    }

    // Load any locally overridden exam questions. If the admin has touched
    // questions at all, the override REPLACES the bundled bank — even if it's
    // an empty array. That way "delete every question" actually means "empty
    // exam", not "fall back to the 55 bundled defaults".
    const localQ = localStorage.getItem(Q_STORE_KEY);
    if (localQ) {
      try {
        const parsed = JSON.parse(localQ);
        if (Array.isArray(parsed)) {
          window.UG_DATA.questions = parsed;
        }
      } catch (_) {}
    }

    // Load any locally overridden safe zones. Same "empty array overrides"
    // rule as questions — if the admin clears them, they're cleared.
    const localSz = localStorage.getItem(SZ_STORE_KEY);
    if (localSz) {
      try {
        const parsed = JSON.parse(localSz);
        if (Array.isArray(parsed)) {
          window.UG_DATA.safeZones = parsed;
        }
      } catch (_) {}
    }

    // Load any locally overridden red zone (it's a single object, not an array).
    const localRz = localStorage.getItem(RZ_STORE_KEY);
    if (localRz) {
      try {
        const parsed = JSON.parse(localRz);
        if (parsed && typeof parsed === 'object') {
          window.UG_DATA.redZone = parsed;
        }
      } catch (_) {}
    }

    // Try to fetch fresh rules from backend (silent)
    fetchRulesFromServer();

    // Wire UI
    document.getElementById('admin-link').addEventListener('click', e => {
      e.preventDefault();
      if (token) openPanel(); else openLogin();
    });
    document.getElementById('admin-login-form').addEventListener('submit', onLogin);
    document.getElementById('admin-logout').addEventListener('click', logout);
    document.getElementById('admin-add').addEventListener('click', addRule);
    document.getElementById('admin-add-cat').addEventListener('click', () => openCatModal(null));
    document.getElementById('cat-edit-form').addEventListener('submit', onCatSubmit);
    document.getElementById('admin-rules-search').addEventListener('input', e => {
      adminQuery = e.target.value;
      renderAdminRules();
    });
    const addQBtn = document.getElementById('admin-add-q');
    if (addQBtn) addQBtn.addEventListener('click', addQuestion);
    const qSearch = document.getElementById('admin-q-search');
    if (qSearch) qSearch.addEventListener('input', e => {
      adminQQuery = e.target.value;
      renderAdminQuestions();
    });

    const addSzBtn = document.getElementById('admin-add-sz');
    if (addSzBtn) addSzBtn.addEventListener('click', addSafeZone);
    // Redundant + button inside the section toolbar
    const addSzBtn2 = document.getElementById('admin-add-sz-2');
    if (addSzBtn2) addSzBtn2.addEventListener('click', addSafeZone);
    // Bulk-delete all safe zones
    const clearSzBtn = document.getElementById('admin-clear-sz');
    if (clearSzBtn) clearSzBtn.addEventListener('click', clearAllSafeZones);
    const szSearch = document.getElementById('admin-sz-search');
    if (szSearch) szSearch.addEventListener('input', e => {
      adminSzQuery = e.target.value;
      renderAdminSafeZones();
    });
    document.querySelectorAll('[data-close-modal]').forEach(el =>
      el.addEventListener('click', () => closeAll())
    );
  }

  async function fetchRulesFromServer() {
    try {
      const r = await fetch(API_RULES);
      if (!r.ok) return;
      const json = await r.json();
      let changed = false;
      if (Array.isArray(json.rules) && json.rules.length) {
        window.UG_DATA.rules = json.rules;
        changed = true;
      }
      if (Array.isArray(json.categories) && json.categories.length) {
        window.UG_DATA.categories = json.categories;
        changed = true;
      }
      // Questions: only override when the backend has actually stored
      // something AND localStorage hasn't already loaded a (possibly empty)
      // user override. The localStorage check prevents the bundled defaults
      // from rushing back after the user has explicitly deleted them.
      if (Array.isArray(json.questions) && json.questions.length &&
          !localStorage.getItem(Q_STORE_KEY)) {
        window.UG_DATA.questions = json.questions;
        changed = true;
      }
      // Safe zones: same rule.
      if (Array.isArray(json.safeZones) && json.safeZones.length &&
          !localStorage.getItem(SZ_STORE_KEY)) {
        window.UG_DATA.safeZones = json.safeZones;
        changed = true;
      }
      // Red zone: object, not an array. Only override when the server has
      // a non-trivial value AND we haven't already loaded a local override.
      if (json.redZone && typeof json.redZone === 'object' &&
          !localStorage.getItem(RZ_STORE_KEY)) {
        window.UG_DATA.redZone = json.redZone;
        changed = true;
      }
      if (changed) notifyDataChanged();
    } catch (_) { /* offline / not deployed yet */ }
  }

  function openLogin() {
    const m = document.getElementById('admin-login-modal');
    m.classList.add('open');
    document.getElementById('admin-code-input').focus();
    document.getElementById('admin-err').textContent = '';
  }

  function closeAll() {
    document.querySelectorAll('.modal-bg').forEach(m => m.classList.remove('open'));
  }

  async function onLogin(e) {
    e.preventDefault();
    const code = document.getElementById('admin-code-input').value.trim();
    const errEl = document.getElementById('admin-err');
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
        closeAll();
        openPanel();
        return;
      }

      let serverMsg = '';
      try {
        const errJson = await r.json();
        serverMsg = errJson.error || '';
      } catch (_) { /* not JSON */ }

      // Local dev fallback: function not deployed (404) + meta tag set
      const metaCode = document.querySelector('meta[name="ug-dev-code"]');
      if (r.status === 404 && metaCode && metaCode.content && code === metaCode.content) {
        token = 'dev-' + Date.now();
        sessionStorage.setItem(SESSION_KEY, token);
        closeAll();
        openPanel();
        return;
      }

      if (r.status === 500 && /ADMIN_CODE/i.test(serverMsg)) {
        errEl.textContent = 'Server misconfigured: set ADMIN_CODE in Netlify env vars.';
      } else if (r.status === 404) {
        errEl.textContent = 'Login function not found — is the site deployed to Netlify?';
      } else if (r.status === 401) {
        errEl.textContent = I18N.pick(window.UG_DATA.ui.admin.wrong);
      } else {
        errEl.textContent = (serverMsg || I18N.pick(window.UG_DATA.ui.admin.wrong))
                          + ' (HTTP ' + r.status + ')';
      }
    } catch (err) {
      errEl.textContent = 'Network error: ' + (err.message || err);
    }
  }

  function logout() {
    token = null;
    sessionStorage.removeItem(SESSION_KEY);
    document.getElementById('admin-panel').classList.remove('open');
  }

  function openPanel() {
    document.getElementById('admin-panel').classList.add('open');
    renderAdminCats();
    renderAdminCatFilter();
    renderAdminRules();
    renderAdminQuestions();
    renderAdminSafeZones();
    renderAdminRedZone();
  }

  /* ===================================================================
     CATEGORIES MANAGEMENT
     =================================================================== */

  function renderAdminCats() {
    const wrap = document.getElementById('admin-cats-list');
    if (!wrap) return;
    const cats = window.UG_DATA.categories || [];
    const ui = window.UG_DATA.ui.admin;

    // Count rules per category
    const ruleCount = {};
    (window.UG_DATA.rules || []).forEach(r => {
      ruleCount[r.cat] = (ruleCount[r.cat] || 0) + 1;
    });

    wrap.innerHTML = '';
    cats.forEach(c => {
      const item = document.createElement('div');
      item.className = 'admin-cat';
      item.dataset.id = c.id;
      const count = ruleCount[c.id] || 0;
      const builtinBadge = c.builtin
        ? `<span class="cat-builtin">${escapeHTML(I18N.pick(ui.builtin))}</span>` : '';

      item.innerHTML = `
        <span class="cat-id">${escapeHTML(c.id)}</span>
        <span class="cat-label">${escapeHTML(labelForCategory(c))}</span>
        ${builtinBadge}
        <span class="cat-count">${count} ${escapeHTML(I18N.pick(ui.catUsed))}</span>
        <div class="actions">
          <button data-act="edit-cat">${escapeHTML(I18N.pick(ui.edit))}</button>
          ${c.builtin ? '' : `<button class="del" data-act="del-cat">${escapeHTML(I18N.pick(ui.delete))}</button>`}
        </div>
      `;
      wrap.appendChild(item);
    });

    wrap.querySelectorAll('button[data-act]').forEach(btn => {
      btn.addEventListener('click', e => {
        const id = e.target.closest('.admin-cat').dataset.id;
        const act = e.target.dataset.act;
        if (act === 'edit-cat') openCatModal(id);
        else if (act === 'del-cat') deleteCategory(id);
      });
    });
  }

  /* Filter pills above the admin rules list */
  function renderAdminCatFilter() {
    const wrap = document.getElementById('admin-cat-filter');
    if (!wrap) return;
    const cats = window.UG_DATA.categories || [];

    wrap.innerHTML = '';
    const all = document.createElement('button');
    all.className = 'cat-tab clickable' + (adminCat === 'all' ? ' active' : '');
    all.dataset.cat = 'all';
    all.textContent = 'ALL';
    wrap.appendChild(all);

    cats.forEach(c => {
      const b = document.createElement('button');
      b.className = 'cat-tab clickable' + (adminCat === c.id ? ' active' : '');
      b.dataset.cat = c.id;
      b.textContent = labelForCategory(c);
      wrap.appendChild(b);
    });

    wrap.querySelectorAll('.cat-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        adminCat = btn.dataset.cat;
        wrap.querySelectorAll('.cat-tab').forEach(x => x.classList.toggle('active', x === btn));
        renderAdminRules();
      });
    });
  }

  function openCatModal(catId) {
    editingCatId = catId; // null = new category
    const ui = window.UG_DATA.ui.admin;
    const modal = document.getElementById('cat-edit-modal');
    const titleEl = document.getElementById('cat-edit-title');
    const inp = document.getElementById('cat-edit-label');
    const err = document.getElementById('cat-edit-err');
    err.textContent = '';

    if (catId) {
      const cat = (window.UG_DATA.categories || []).find(c => c.id === catId);
      titleEl.textContent = I18N.pick(ui.editCat);
      inp.value = cat ? labelForCategory(cat) : '';
    } else {
      titleEl.textContent = I18N.pick(ui.newCat);
      inp.value = '';
    }
    modal.classList.add('open');
    setTimeout(() => inp.focus(), 100);
  }

  function onCatSubmit(e) {
    e.preventDefault();
    const ui = window.UG_DATA.ui.admin;
    const label = document.getElementById('cat-edit-label').value.trim();
    const err = document.getElementById('cat-edit-err');
    err.textContent = '';

    if (!label) { err.textContent = I18N.pick(ui.catEmpty); return; }

    const cats = window.UG_DATA.categories || (window.UG_DATA.categories = []);
    // Duplicate label check (case-insensitive, against other categories)
    const dup = cats.some(c => c.id !== editingCatId
      && labelForCategory(c).toLowerCase() === label.toLowerCase());
    if (dup) { err.textContent = I18N.pick(ui.catDup); return; }

    if (editingCatId) {
      // Update existing
      const cat = cats.find(c => c.id === editingCatId);
      if (cat) cat.label = label;
    } else {
      // Create new
      const id = generateCatId(label);
      cats.push({ id, label, builtin: false });
    }

    editingCatId = null;
    closeAll();
    persistAndRefresh();
    toast(I18N.pick(ui.saved));
  }

  function generateCatId(label) {
    const base = label.toLowerCase()
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '') // strip accents
      .replace(/[^a-z0-9]+/g, '_')
      .replace(/^_+|_+$/g, '')
      .slice(0, 24) || 'cat';
    const cats = window.UG_DATA.categories || [];
    let id = base;
    let i = 1;
    while (cats.some(c => c.id === id)) {
      id = base + '_' + (++i);
    }
    return id;
  }

  function deleteCategory(catId) {
    const ui = window.UG_DATA.ui.admin;
    const cats = window.UG_DATA.categories || [];
    const cat = cats.find(c => c.id === catId);
    if (!cat || cat.builtin) return;

    // Block if rules still use this category
    const inUse = (window.UG_DATA.rules || []).some(r => r.cat === catId);
    if (inUse) {
      alert(I18N.pick(ui.catDelBlocked));
      return;
    }

    if (!confirm(I18N.pick(ui.confirmDel))) return;
    window.UG_DATA.categories = cats.filter(c => c.id !== catId);
    if (adminCat === catId) adminCat = 'all';
    persistAndRefresh();
    toast(I18N.pick(ui.saved));
  }

  function labelForCategory(c) {
    if (c.builtin && window.UG_DATA.ui.categories && window.UG_DATA.ui.categories[c.id]) {
      return I18N.pick(window.UG_DATA.ui.categories[c.id]);
    }
    return c.label || c.id;
  }

  /* ===================================================================
     RULES MANAGEMENT
     =================================================================== */

  function renderAdminRules() {
    const wrap = document.getElementById('admin-rules-list');
    if (!wrap) return;
    wrap.innerHTML = '';
    const rules = window.UG_DATA.rules || [];
    const cats = window.UG_DATA.categories || [];
    const q = adminQuery.trim().toLowerCase();

    const visible = rules
      .map((r, originalIdx) => ({ r, originalIdx }))
      .filter(({ r }) => {
        if (adminCat !== 'all' && r.cat !== adminCat) return false;
        if (!q) return true;
        const txt = ((r.text.ar || '') + ' ' + (r.text.en || '') + ' ' + (r.text.fr || ''))
          .toLowerCase();
        return txt.includes(q) || r.id.toLowerCase().includes(q);
      });

    if (visible.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'rules-empty';
      empty.textContent = I18N.pick(window.UG_DATA.ui.rules.noResults);
      wrap.appendChild(empty);
      return;
    }

    // Pre-compute a clean per-category position number for each rule.
    // This is what we show in the admin panel (instead of the raw internal
    // r.id which is just a timestamp like "n1715024824100").
    const positionByRuleId = {};
    const seenByCat = {};
    (rules || []).forEach(rule => {
      seenByCat[rule.cat] = (seenByCat[rule.cat] || 0) + 1;
      positionByRuleId[rule.id] = seenByCat[rule.cat];
    });

    visible.forEach(({ r }) => {
      const item = document.createElement('div');
      item.className = 'admin-rule' + (r.active === false ? ' inactive' : '');
      item.dataset.id = r.id;

      const catObj = cats.find(c => c.id === r.cat);
      const catLabel = catObj ? labelForCategory(catObj) : r.cat;
      const pos = String(positionByRuleId[r.id] || 1).padStart(2, '0');

      if (editing === r.id) {
        item.innerHTML = renderEditForm(r, pos);
      } else {
        item.innerHTML = `
          <div class="id">#${pos}<small>${escapeHTML(catLabel)}</small></div>
          <div class="langs">
            <div class="lang-row"><label>AR</label><div style="direction:rtl">${escapeHTML(r.text.ar)}</div></div>
            <div class="lang-row"><label>EN</label><div>${escapeHTML(r.text.en)}</div></div>
            <div class="lang-row"><label>FR</label><div>${escapeHTML(r.text.fr)}</div></div>
          </div>
          <div class="actions">
            <button data-act="edit">${escapeHTML(I18N.pick(window.UG_DATA.ui.admin.edit))}</button>
            <button data-act="toggle">${r.active === false
              ? escapeHTML(I18N.pick(window.UG_DATA.ui.admin.inactive))
              : escapeHTML(I18N.pick(window.UG_DATA.ui.admin.active))}</button>
            <button data-act="up">↑</button>
            <button data-act="down">↓</button>
            <button class="del" data-act="del">${escapeHTML(I18N.pick(window.UG_DATA.ui.admin.delete))}</button>
          </div>
        `;
      }
      wrap.appendChild(item);
    });

    // Wire actions
    wrap.querySelectorAll('button[data-act]').forEach(btn => {
      btn.addEventListener('click', e => {
        const id = e.target.closest('.admin-rule').dataset.id;
        const act = e.target.dataset.act;
        handleAction(act, id);
      });
    });
  }

  function renderEditForm(r, pos) {
    const ui = window.UG_DATA.ui.admin;
    const cats = window.UG_DATA.categories || [];
    const opts = cats.map(c =>
      `<option value="${escapeAttr(c.id)}" ${r.cat === c.id ? 'selected' : ''}>${escapeHTML(labelForCategory(c))}</option>`
    ).join('');

    return `
      <div class="id">#${escapeHTML(pos || '01')}</div>
      <div style="grid-column:span 2">
        <div class="admin-edit-row">
          <label>Category</label>
          <select data-field="cat">${opts}</select>
        </div>
        <div class="admin-edit-row">
          <label>Arabic</label>
          <textarea data-field="ar" dir="rtl">${escapeHTML(r.text.ar)}</textarea>
        </div>
        <div class="admin-edit-row">
          <label>English</label>
          <textarea data-field="en">${escapeHTML(r.text.en)}</textarea>
        </div>
        <div class="admin-edit-row">
          <label>French</label>
          <textarea data-field="fr">${escapeHTML(r.text.fr)}</textarea>
        </div>
        <div style="display:flex; gap:8px">
          <button class="btn btn-sm" data-act="save"><span>${escapeHTML(I18N.pick(ui.save))}</span></button>
          <button class="btn btn-sm btn-ghost" data-act="cancel"><span>${escapeHTML(I18N.pick(ui.cancel))}</span></button>
        </div>
      </div>
    `;
  }

  function handleAction(act, id) {
    const rules = window.UG_DATA.rules;
    const idx = rules.findIndex(r => r.id === id);
    if (idx < 0) return;

    switch (act) {
      case 'edit':
        editing = id;
        renderAdminRules();
        break;
      case 'cancel':
        editing = null;
        renderAdminRules();
        break;
      case 'save': {
        const card = document.querySelector(`.admin-rule[data-id="${id}"]`);
        rules[idx].cat     = card.querySelector('[data-field="cat"]').value;
        rules[idx].text.ar = card.querySelector('[data-field="ar"]').value.trim();
        rules[idx].text.en = card.querySelector('[data-field="en"]').value.trim();
        rules[idx].text.fr = card.querySelector('[data-field="fr"]').value.trim();
        editing = null;
        persistAndRefresh();
        toast(I18N.pick(window.UG_DATA.ui.admin.saved));
        break;
      }
      case 'toggle':
        rules[idx].active = rules[idx].active === false;
        persistAndRefresh();
        break;
      case 'up':
        if (idx > 0) {
          [rules[idx - 1], rules[idx]] = [rules[idx], rules[idx - 1]];
          persistAndRefresh();
        }
        break;
      case 'down':
        if (idx < rules.length - 1) {
          [rules[idx + 1], rules[idx]] = [rules[idx], rules[idx + 1]];
          persistAndRefresh();
        }
        break;
      case 'del':
        if (confirm(I18N.pick(window.UG_DATA.ui.admin.confirmDel))) {
          rules.splice(idx, 1);
          persistAndRefresh();
        }
        break;
    }
  }

  function addRule() {
    const cats = window.UG_DATA.categories || [];
    // Default to the currently filtered category, or first category
    let defaultCat = (adminCat !== 'all') ? adminCat : (cats[0] && cats[0].id) || 'general';

    // Build a clean, collision-free id like "<cat>-<n>". The user never sees
    // this string (the admin panel shows a per-category position number
    // instead) but a readable id keeps localStorage/blob dumps debuggable.
    const sameCat = window.UG_DATA.rules.filter(r => r.cat === defaultCat);
    let n = sameCat.length + 1;
    let newId = defaultCat + '-' + n;
    while (window.UG_DATA.rules.some(r => r.id === newId)) {
      n++;
      newId = defaultCat + '-' + n;
    }

    window.UG_DATA.rules.push({
      id: newId,
      cat: defaultCat,
      active: true,
      text: { ar: '', en: '', fr: '' }
    });
    editing = newId;
    persistLocal(); // save now so reloads don't lose it
    renderAdminRules();
    renderAdminCats(); // refresh counts
    setTimeout(() => {
      const el = document.querySelector(`.admin-rule[data-id="${newId}"]`);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 50);
  }

  /* ===================================================================
     EXAM QUESTIONS MANAGEMENT
     Each question = { id, q:{ar,en,fr}, options:{ar:[4],en:[4],fr:[4]}, correct, explain:{ar,en,fr} }
     The exam picks 20 of these at random per session (see quiz.js).
     =================================================================== */

  function getQuestions() {
    if (!Array.isArray(window.UG_DATA.questions)) window.UG_DATA.questions = [];
    return window.UG_DATA.questions;
  }

  function renderAdminQuestions() {
    const wrap = document.getElementById('admin-q-list');
    if (!wrap) return;
    wrap.innerHTML = '';
    const ui = window.UG_DATA.ui.admin;
    const all = getQuestions();
    const q = adminQQuery.trim().toLowerCase();

    const visible = all
      .map((qq, idx) => ({ qq, idx }))
      .filter(({ qq }) => {
        if (!q) return true;
        const blob = [
          qq.q && qq.q.ar, qq.q && qq.q.en, qq.q && qq.q.fr,
          qq.id
        ].join(' ').toLowerCase();
        return blob.includes(q);
      });

    if (visible.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'rules-empty';
      empty.textContent = I18N.pick(ui.qEmpty);
      wrap.appendChild(empty);
      return;
    }

    visible.forEach(({ qq, idx }) => {
      const item = document.createElement('div');
      item.className = 'admin-rule admin-q';
      item.dataset.id = qq.id;
      const pos = String(idx + 1).padStart(2, '0');

      if (editingQ === qq.id) {
        item.innerHTML = renderQEditForm(qq, pos);
      } else {
        const correctText = (qq.options && qq.options.en && qq.options.en[qq.correct]) || '—';
        item.innerHTML = `
          <div class="id">#${pos}<small>${escapeHTML(I18N.pick(window.UG_DATA.ui.exam.question))}</small></div>
          <div class="langs">
            <div class="lang-row"><label>AR</label><div style="direction:rtl">${escapeHTML((qq.q && qq.q.ar) || '')}</div></div>
            <div class="lang-row"><label>EN</label><div>${escapeHTML((qq.q && qq.q.en) || '')}</div></div>
            <div class="lang-row"><label>FR</label><div>${escapeHTML((qq.q && qq.q.fr) || '')}</div></div>
            <div class="lang-row"><label>✓</label><div style="color:var(--green); font-weight:600">${escapeHTML(correctText)}</div></div>
          </div>
          <div class="actions">
            <button data-act="q-edit">${escapeHTML(I18N.pick(ui.edit))}</button>
            <button data-act="q-up">↑</button>
            <button data-act="q-down">↓</button>
            <button class="del" data-act="q-del">${escapeHTML(I18N.pick(ui.delete))}</button>
          </div>
        `;
      }
      wrap.appendChild(item);
    });

    wrap.querySelectorAll('button[data-act]').forEach(btn => {
      btn.addEventListener('click', e => {
        const id = e.target.closest('.admin-q').dataset.id;
        const act = e.target.dataset.act;
        handleQAction(act, id);
      });
    });
  }

  function renderQEditForm(qq, pos) {
    const ui = window.UG_DATA.ui.admin;
    const langs = ['ar', 'en', 'fr'];

    // 4 option blocks, each with the 3 language inputs + a "correct" radio.
    const optionBlocks = [0, 1, 2, 3].map(i => {
      const checked = i === (qq.correct || 0) ? 'checked' : '';
      return `
        <div class="q-option-block">
          <label class="q-option-head">
            <input type="radio" name="q-correct-${escapeAttr(qq.id)}" value="${i}" data-field="correct" ${checked}>
            <span class="q-option-num">${escapeHTML(I18N.pick(ui.qOption))} ${i + 1}</span>
            <span class="q-option-correct-badge">✓ ${escapeHTML(I18N.pick(ui.qCorrect))}</span>
            <span class="q-option-hint">${escapeHTML(I18N.pick(ui.qPickHint))}</span>
          </label>
          ${langs.map(lng => `
            <div class="admin-edit-row">
              <label>${lng.toUpperCase()}</label>
              <input type="text" data-field="opt-${lng}-${i}" ${lng === 'ar' ? 'dir="rtl"' : ''} value="${escapeAttr((qq.options && qq.options[lng] && qq.options[lng][i]) || '')}" placeholder="${escapeAttr(I18N.pick(ui.qOptionPh) || '')}">
            </div>
          `).join('')}
        </div>
      `;
    }).join('');

    return `
      <div class="id">#${escapeHTML(pos || '01')}</div>
      <div style="grid-column:span 2">
        <h4 class="q-edit-section">${escapeHTML(I18N.pick(ui.qQuestion))}</h4>
        ${langs.map(lng => `
          <div class="admin-edit-row">
            <label>${lng.toUpperCase()}</label>
            <textarea data-field="q-${lng}" ${lng === 'ar' ? 'dir="rtl"' : ''}>${escapeHTML((qq.q && qq.q[lng]) || '')}</textarea>
          </div>
        `).join('')}

        <h4 class="q-edit-section">${escapeHTML(I18N.pick(ui.qOptions))}</h4>
        ${optionBlocks}

        <h4 class="q-edit-section">${escapeHTML(I18N.pick(ui.qExplain))}</h4>
        ${langs.map(lng => `
          <div class="admin-edit-row">
            <label>${lng.toUpperCase()}</label>
            <textarea data-field="ex-${lng}" ${lng === 'ar' ? 'dir="rtl"' : ''}>${escapeHTML((qq.explain && qq.explain[lng]) || '')}</textarea>
          </div>
        `).join('')}

        <div style="display:flex; gap:8px; margin-top: 12px">
          <button class="btn btn-sm" data-act="q-save"><span>${escapeHTML(I18N.pick(ui.save))}</span></button>
          <button class="btn btn-sm btn-ghost" data-act="q-cancel"><span>${escapeHTML(I18N.pick(ui.cancel))}</span></button>
        </div>
      </div>
    `;
  }

  function handleQAction(act, id) {
    const list = getQuestions();
    const idx = list.findIndex(q => q.id === id);
    if (idx < 0) return;

    switch (act) {
      case 'q-edit':
        editingQ = id;
        renderAdminQuestions();
        // Scroll into view so the user sees the freshly-opened form
        setTimeout(() => {
          const el = document.querySelector(`.admin-q[data-id="${id}"]`);
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 50);
        break;

      case 'q-cancel': {
        // If we're cancelling a brand-new question that has no real content,
        // remove it instead of leaving an empty placeholder behind.
        const cur = list[idx];
        const isBlank = !cur.q || !cur.q.en || !cur.q.en.trim();
        if (isBlank) list.splice(idx, 1);
        editingQ = null;
        persistLocal();
        renderAdminQuestions();
        break;
      }

      case 'q-save': {
        const card = document.querySelector(`.admin-q[data-id="${id}"]`);
        if (!card) return;

        const val = sel => {
          const el = card.querySelector(`[data-field="${sel}"]`);
          return el ? el.value.trim() : '';
        };

        const q = {
          ar: val('q-ar'), en: val('q-en'), fr: val('q-fr')
        };
        const options = {
          ar: [val('opt-ar-0'), val('opt-ar-1'), val('opt-ar-2'), val('opt-ar-3')],
          en: [val('opt-en-0'), val('opt-en-1'), val('opt-en-2'), val('opt-en-3')],
          fr: [val('opt-fr-0'), val('opt-fr-1'), val('opt-fr-2'), val('opt-fr-3')]
        };
        const explain = {
          ar: val('ex-ar'), en: val('ex-en'), fr: val('ex-fr')
        };
        const correctEl = card.querySelector('input[data-field="correct"]:checked');
        const correct = correctEl ? parseInt(correctEl.value, 10) : 0;

        // Validate: question + all 4 options must be filled in every language.
        const allFilled =
          q.ar && q.en && q.fr &&
          options.ar.every(Boolean) && options.en.every(Boolean) && options.fr.every(Boolean);

        if (!allFilled) {
          alert(I18N.pick(window.UG_DATA.ui.admin.qIncomplete));
          return;
        }

        list[idx] = { id, q, options, correct, explain };
        editingQ = null;
        persistAndRefresh();
        toast(I18N.pick(window.UG_DATA.ui.admin.saved));
        break;
      }

      case 'q-up':
        if (idx > 0) {
          [list[idx - 1], list[idx]] = [list[idx], list[idx - 1]];
          persistAndRefresh();
        }
        break;

      case 'q-down':
        if (idx < list.length - 1) {
          [list[idx + 1], list[idx]] = [list[idx], list[idx + 1]];
          persistAndRefresh();
        }
        break;

      case 'q-del':
        if (confirm(I18N.pick(window.UG_DATA.ui.admin.confirmDel))) {
          list.splice(idx, 1);
          persistAndRefresh();
        }
        break;
    }
  }

  function addQuestion() {
    const list = getQuestions();
    // Pick an id that doesn't clash with bundled "qN" ids.
    let n = list.length + 1;
    let newId = 'q-' + n;
    while (list.some(q => q.id === newId)) {
      n++;
      newId = 'q-' + n;
    }

    list.push({
      id: newId,
      q: { ar: '', en: '', fr: '' },
      options: { ar: ['', '', '', ''], en: ['', '', '', ''], fr: ['', '', '', ''] },
      correct: 0,
      explain: { ar: '', en: '', fr: '' }
    });
    editingQ = newId;
    persistLocal();
    renderAdminQuestions();
    setTimeout(() => {
      const el = document.querySelector(`.admin-q[data-id="${newId}"]`);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 50);
  }

  /* ===================================================================
     SAFE ZONES MANAGEMENT
     Each zone = { id, name:{ar,en,fr}, desc:{ar,en,fr}, image: dataURL|null }
     Images are stored as base64 data URLs (auto-resized client-side
     before encoding) so everything lives in the same JSON blob.
     =================================================================== */

  // Tunables for the client-side image pipeline. 1200px max width strikes
  // a good balance between visual quality and blob size (~150-250 KB per
  // photo after JPEG-80). 10 MB original cap stops absurd uploads cold.
  const SZ_MAX_DIM_PX     = 1200;
  const SZ_JPEG_QUALITY   = 0.82;
  const SZ_MAX_INPUT_SIZE = 10 * 1024 * 1024;   // 10 MB

  function getSafeZones() {
    if (!Array.isArray(window.UG_DATA.safeZones)) window.UG_DATA.safeZones = [];
    return window.UG_DATA.safeZones;
  }

  function renderAdminSafeZones() {
    const wrap = document.getElementById('admin-sz-list');
    if (!wrap) return;
    wrap.innerHTML = '';

    const ui = window.UG_DATA.ui.admin;
    const all = getSafeZones();
    const q = adminSzQuery.trim().toLowerCase();

    // Update the count chip at the top of the section
    updateSafeZoneCount(all.length);

    const visible = all
      .map((zone, idx) => ({ zone, idx }))
      .filter(({ zone }) => {
        if (!q) return true;
        const blob = [
          zone.name && zone.name.ar, zone.name && zone.name.en, zone.name && zone.name.fr,
          zone.desc && zone.desc.ar, zone.desc && zone.desc.en, zone.desc && zone.desc.fr,
          zone.id
        ].join(' ').toLowerCase();
        return blob.includes(q);
      });

    if (visible.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'rules-empty';
      empty.textContent = I18N.pick(ui.szEmpty);
      wrap.appendChild(empty);
      return;
    }

    visible.forEach(({ zone, idx }) => {
      const item = document.createElement('div');
      item.className = 'admin-rule admin-sz';
      item.dataset.id = zone.id;
      const pos = String(idx + 1).padStart(2, '0');

      if (editingSz === zone.id) {
        item.innerHTML = renderSzEditForm(zone, pos);
      } else {
        const thumb = zone.image
          ? `<img class="admin-sz-thumb" src="${escapeAttr(zone.image)}" alt="">`
          : `<div class="admin-sz-thumb admin-sz-thumb-placeholder" aria-hidden="true">
               <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                 <path d="M3 17l5-5 4 4 5-5 4 4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
                 <circle cx="8.5" cy="8.5" r="1.5" stroke="currentColor" stroke-width="1.6"/>
                 <rect x="3" y="4" width="18" height="16" rx="2" stroke="currentColor" stroke-width="1.6"/>
               </svg>
             </div>`;

        item.innerHTML = `
          <div class="id">#${pos}<small>${escapeHTML(I18N.pick(window.UG_DATA.ui.safezones.heading))}</small></div>
          <div class="admin-sz-row">
            ${thumb}
            <div class="langs">
              <div class="lang-row"><label>AR</label><div style="direction:rtl"><strong>${escapeHTML((zone.name && zone.name.ar) || '')}</strong>${(zone.desc && zone.desc.ar) ? ' — ' + escapeHTML(zone.desc.ar) : ''}</div></div>
              <div class="lang-row"><label>EN</label><div><strong>${escapeHTML((zone.name && zone.name.en) || '')}</strong>${(zone.desc && zone.desc.en) ? ' — ' + escapeHTML(zone.desc.en) : ''}</div></div>
              <div class="lang-row"><label>FR</label><div><strong>${escapeHTML((zone.name && zone.name.fr) || '')}</strong>${(zone.desc && zone.desc.fr) ? ' — ' + escapeHTML(zone.desc.fr) : ''}</div></div>
            </div>
          </div>
          <div class="actions">
            <button data-act="sz-edit">${escapeHTML(I18N.pick(ui.edit))}</button>
            <button data-act="sz-up">↑</button>
            <button data-act="sz-down">↓</button>
            <button class="del" data-act="sz-del">${escapeHTML(I18N.pick(ui.delete))}</button>
          </div>
        `;
      }
      wrap.appendChild(item);
    });

    // Wire button actions for non-editing rows
    wrap.querySelectorAll('.admin-sz button[data-act]').forEach(btn => {
      btn.addEventListener('click', e => {
        const id = e.target.closest('.admin-sz').dataset.id;
        const act = e.target.dataset.act;
        handleSzAction(act, id);
      });
    });

    // Wire the inline edit-form inputs (file pickers, save/cancel/remove buttons)
    wrap.querySelectorAll('.admin-sz [data-sz-edit]').forEach(el => {
      const id  = el.closest('.admin-sz').dataset.id;
      const evt = el.dataset.szEdit;
      if (evt === 'file') {
        el.addEventListener('change', e => onSzFileChange(id, e.target.files[0]));
      } else if (evt === 'save' || evt === 'cancel' || evt === 'remove-image' || evt === 'pick-file') {
        el.addEventListener('click', () => handleSzAction('sz-' + evt, id));
      }
    });
  }

  function renderSzEditForm(zone, pos) {
    const ui = window.UG_DATA.ui.admin;
    const langs = ['ar', 'en', 'fr'];
    const inputId = 'sz-file-' + escapeAttr(zone.id);

    const imageBlock = zone.image
      ? `
        <div class="sz-image-preview">
          <img src="${escapeAttr(zone.image)}" alt="">
          <div class="sz-image-actions">
            <button class="btn btn-sm" type="button" data-sz-edit="pick-file">
              <span>${escapeHTML(I18N.pick(ui.szReplaceImage))}</span>
            </button>
            <button class="btn btn-sm btn-ghost" type="button" data-sz-edit="remove-image">
              <span>${escapeHTML(I18N.pick(ui.szRemoveImage))}</span>
            </button>
          </div>
        </div>
      `
      : `
        <div class="sz-image-dropzone" data-sz-edit="pick-file">
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M12 16V4M7 9l5-5 5 5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M5 20h14" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
          </svg>
          <div class="sz-image-dropzone-text">
            <strong>${escapeHTML(I18N.pick(ui.szUpload))}</strong>
            <small>${escapeHTML(I18N.pick(ui.szUploadHint))}</small>
          </div>
        </div>
      `;

    return `
      <div class="id">#${escapeHTML(pos || '01')}</div>
      <div style="grid-column:span 2">
        <h4 class="q-edit-section">${escapeHTML(I18N.pick(ui.szImage))}</h4>
        ${imageBlock}
        <input type="file" id="${inputId}" data-sz-edit="file"
               accept="image/png,image/jpeg,image/jpg,image/webp" style="display:none">

        <h4 class="q-edit-section">${escapeHTML(I18N.pick(ui.szName))}</h4>
        ${langs.map(lng => `
          <div class="admin-edit-row">
            <label>${lng.toUpperCase()}</label>
            <input type="text" data-field="name-${lng}" ${lng === 'ar' ? 'dir="rtl"' : ''} value="${escapeAttr((zone.name && zone.name[lng]) || '')}">
          </div>
        `).join('')}

        <h4 class="q-edit-section">${escapeHTML(I18N.pick(ui.szDesc))}</h4>
        ${langs.map(lng => `
          <div class="admin-edit-row">
            <label>${lng.toUpperCase()}</label>
            <textarea data-field="desc-${lng}" ${lng === 'ar' ? 'dir="rtl"' : ''}>${escapeHTML((zone.desc && zone.desc[lng]) || '')}</textarea>
          </div>
        `).join('')}

        <div style="display:flex; gap:8px; margin-top:12px">
          <button class="btn btn-sm" type="button" data-sz-edit="save"><span>${escapeHTML(I18N.pick(ui.save))}</span></button>
          <button class="btn btn-sm btn-ghost" type="button" data-sz-edit="cancel"><span>${escapeHTML(I18N.pick(ui.cancel))}</span></button>
        </div>
      </div>
    `;
  }

  function handleSzAction(act, id) {
    const list = getSafeZones();
    const idx = list.findIndex(z => z.id === id);
    if (idx < 0) return;

    switch (act) {
      case 'sz-edit':
        editingSz = id;
        renderAdminSafeZones();
        setTimeout(() => {
          const el = document.querySelector(`.admin-sz[data-id="${id}"]`);
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 50);
        break;

      case 'sz-pick-file': {
        // Open the hidden file input
        const inp = document.getElementById('sz-file-' + id);
        if (inp) inp.click();
        break;
      }

      case 'sz-remove-image':
        list[idx].image = null;
        // Stay in edit mode so the user can immediately upload a replacement
        // (or save with no image). Re-render to swap preview → dropzone.
        renderAdminSafeZones();
        break;

      case 'sz-cancel': {
        // Drop a never-saved zone instead of leaving an empty card behind.
        const cur = list[idx];
        const isBlank = !cur.name || !cur.name.en || !cur.name.en.trim();
        if (isBlank) list.splice(idx, 1);
        editingSz = null;
        persistLocal();
        renderAdminSafeZones();
        break;
      }

      case 'sz-save': {
        const card = document.querySelector(`.admin-sz[data-id="${id}"]`);
        if (!card) return;

        const val = sel => {
          const el = card.querySelector(`[data-field="${sel}"]`);
          return el ? el.value.trim() : '';
        };

        const name = { ar: val('name-ar'), en: val('name-en'), fr: val('name-fr') };
        const desc = { ar: val('desc-ar'), en: val('desc-en'), fr: val('desc-fr') };

        if (!name.ar || !name.en || !name.fr) {
          alert(I18N.pick(window.UG_DATA.ui.admin.szNameRequired));
          return;
        }

        // Preserve whatever image is currently on the zone (already updated
        // in-place by onSzFileChange and sz-remove-image).
        list[idx] = { id, name, desc, image: list[idx].image || null };
        editingSz = null;
        persistAndRefresh();
        toast(I18N.pick(window.UG_DATA.ui.admin.saved));
        break;
      }

      case 'sz-up':
        if (idx > 0) {
          [list[idx - 1], list[idx]] = [list[idx], list[idx - 1]];
          persistAndRefresh();
        }
        break;

      case 'sz-down':
        if (idx < list.length - 1) {
          [list[idx + 1], list[idx]] = [list[idx], list[idx + 1]];
          persistAndRefresh();
        }
        break;

      case 'sz-del':
        if (confirm(I18N.pick(window.UG_DATA.ui.admin.confirmDel))) {
          list.splice(idx, 1);
          persistAndRefresh();
        }
        break;
    }
  }

  async function onSzFileChange(id, file) {
    if (!file) return;
    const ui = window.UG_DATA.ui.admin;

    if (file.size > SZ_MAX_INPUT_SIZE) {
      alert(I18N.pick(ui.szTooBig));
      return;
    }
    if (!/^image\/(png|jpe?g|webp)$/i.test(file.type)) {
      alert(I18N.pick(ui.szBadType));
      return;
    }

    try {
      const dataUrl = await processImageFile(file);
      const list = getSafeZones();
      const idx = list.findIndex(z => z.id === id);
      if (idx >= 0) {
        list[idx].image = dataUrl;
        // Stay in edit mode; just re-render so the preview swaps in.
        renderAdminSafeZones();
      }
    } catch (e) {
      console.error('Failed to process image:', e);
      alert('Could not process the image: ' + (e.message || e));
    }
  }

  /**
   * Take a File from <input type="file">, decode it as an image, resize so the
   * longest edge ≤ SZ_MAX_DIM_PX, and return a JPEG base64 data URL.
   * This is the whole reason base64-in-JSON is practical: a 6 MB phone photo
   * comes out the other side as a ~200 KB string.
   */
  function processImageFile(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const ratio = Math.min(1, SZ_MAX_DIM_PX / Math.max(img.width, img.height));
          const w = Math.round(img.width * ratio);
          const h = Math.round(img.height * ratio);
          const canvas = document.createElement('canvas');
          canvas.width = w; canvas.height = h;
          const ctx = canvas.getContext('2d');
          // White backdrop in case the source has transparency (PNGs) —
          // JPEG can't carry alpha, so without this we'd get black.
          ctx.fillStyle = '#0a0c10';
          ctx.fillRect(0, 0, w, h);
          ctx.drawImage(img, 0, 0, w, h);
          try {
            resolve(canvas.toDataURL('image/jpeg', SZ_JPEG_QUALITY));
          } catch (e) { reject(e); }
        };
        img.onerror = () => reject(new Error('Could not decode image'));
        img.src = reader.result;
      };
      reader.onerror = () => reject(new Error('Could not read file'));
      reader.readAsDataURL(file);
    });
  }

  function addSafeZone() {
    const list = getSafeZones();
    let n = list.length + 1;
    let newId = 'sz-' + n;
    while (list.some(z => z.id === newId)) {
      n++;
      newId = 'sz-' + n;
    }
    list.push({
      id: newId,
      name: { ar: '', en: '', fr: '' },
      desc: { ar: '', en: '', fr: '' },
      image: null
    });
    editingSz = newId;
    persistLocal();
    renderAdminSafeZones();
    setTimeout(() => {
      const el = document.querySelector(`.admin-sz[data-id="${newId}"]`);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 50);
  }

  function updateSafeZoneCount(n) {
    const el = document.getElementById('admin-sz-count');
    if (!el) return;
    const ui = window.UG_DATA.ui.admin;
    let txt;
    if (n === 0)      txt = I18N.pick(ui.szCountZero);
    else if (n === 1) txt = I18N.pick(ui.szCountOne);
    else              txt = I18N.pick(ui.szCountMany).replace('{n}', n);
    el.textContent = txt;
  }

  // Wipe every safe zone in one click. Two-step confirm so it can't fire
  // by accident — the standard browser confirm is enough deterrent without
  // adding another modal.
  function clearAllSafeZones() {
    const list = getSafeZones();
    if (list.length === 0) return;
    if (!confirm(I18N.pick(window.UG_DATA.ui.admin.szConfirmClear))) return;
    list.length = 0;            // mutate in place so other refs see it
    editingSz = null;
    persistAndRefresh();
    toast(I18N.pick(window.UG_DATA.ui.admin.saved));
  }

  /* ===================================================================
     RED ZONE MANAGEMENT (single zone)
     Unlike safe zones (a list of CRUD records), the red zone is exactly
     ONE object: { name:{ar,en,fr}, desc:{ar,en,fr}, image: dataURL|null }.
     The admin editor is therefore always in "edit mode" — no add/delete
     buttons, just three text inputs + an image picker. Save commits to
     localStorage and (if deployed) Netlify Blobs.
     =================================================================== */

  // Bigger than safe zones (1200 there) because this is a hero image and
  // the public page renders it wide. 1600px keeps map legibility while
  // still keeping the encoded data URL under ~400 KB at quality 82.
  const RZ_MAX_DIM_PX     = 1600;
  const RZ_JPEG_QUALITY   = 0.82;
  const RZ_MAX_INPUT_SIZE = 12 * 1024 * 1024;   // 12 MB — slightly higher than SZ

  function getRedZone() {
    if (!window.UG_DATA.redZone || typeof window.UG_DATA.redZone !== 'object') {
      window.UG_DATA.redZone = { name: { ar: '', en: '', fr: '' }, desc: { ar: '', en: '', fr: '' }, image: null };
    }
    return window.UG_DATA.redZone;
  }

  function renderAdminRedZone() {
    const wrap = document.getElementById('admin-rz-editor');
    if (!wrap) return;

    const ui = window.UG_DATA.ui.admin;
    const rz = getRedZone();
    const langs = ['ar', 'en', 'fr'];

    const imageBlock = rz.image
      ? `
        <div class="rz-image-preview">
          <img src="${escapeAttr(rz.image)}" alt="">
          <div class="rz-image-actions">
            <button class="btn btn-sm" type="button" data-rz-edit="pick-file">
              <span>${escapeHTML(I18N.pick(ui.szReplaceImage))}</span>
            </button>
            <button class="btn btn-sm btn-ghost" type="button" data-rz-edit="remove-image">
              <span>${escapeHTML(I18N.pick(ui.szRemoveImage))}</span>
            </button>
          </div>
        </div>
      `
      : `
        <div class="rz-image-dropzone" data-rz-edit="pick-file">
          <svg width="42" height="42" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M12 16V4M7 9l5-5 5 5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M5 20h14" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
          </svg>
          <div class="rz-image-dropzone-text">
            <strong>${escapeHTML(I18N.pick(ui.rzUpload))}</strong>
            <small>${escapeHTML(I18N.pick(ui.rzUploadHint))}</small>
          </div>
        </div>
      `;

    wrap.innerHTML = `
      <div class="admin-rule admin-rz">
        <div class="id">${escapeHTML(I18N.pick(window.UG_DATA.ui.redzone.heading))}</div>
        <div style="grid-column:span 2">
          <h4 class="q-edit-section">${escapeHTML(I18N.pick(ui.rzImageBig))}</h4>
          ${imageBlock}
          <input type="file" id="rz-file" data-rz-edit="file"
                 accept="image/png,image/jpeg,image/jpg,image/webp" style="display:none">

          <h4 class="q-edit-section">${escapeHTML(I18N.pick(ui.szName))}</h4>
          ${langs.map(lng => `
            <div class="admin-edit-row">
              <label>${lng.toUpperCase()}</label>
              <input type="text" data-rz-field="name-${lng}" ${lng === 'ar' ? 'dir="rtl"' : ''} value="${escapeAttr((rz.name && rz.name[lng]) || '')}">
            </div>
          `).join('')}

          <h4 class="q-edit-section">${escapeHTML(I18N.pick(ui.szDesc))}</h4>
          ${langs.map(lng => `
            <div class="admin-edit-row">
              <label>${lng.toUpperCase()}</label>
              <textarea data-rz-field="desc-${lng}" ${lng === 'ar' ? 'dir="rtl"' : ''}>${escapeHTML((rz.desc && rz.desc[lng]) || '')}</textarea>
            </div>
          `).join('')}

          <div style="display:flex; gap:8px; margin-top:12px">
            <button class="btn btn-sm" type="button" data-rz-edit="save"><span>${escapeHTML(I18N.pick(ui.save))}</span></button>
          </div>
        </div>
      </div>
    `;

    // Wire the events. Single-zone editor so we don't need card lookups —
    // everything lives in this one #admin-rz-editor block.
    wrap.querySelectorAll('[data-rz-edit]').forEach(el => {
      const evt = el.dataset.rzEdit;
      if (evt === 'file') {
        el.addEventListener('change', e => onRzFileChange(e.target.files[0]));
      } else {
        el.addEventListener('click', () => handleRzAction('rz-' + evt));
      }
    });
  }

  function handleRzAction(act) {
    const rz = getRedZone();
    switch (act) {
      case 'rz-pick-file': {
        const inp = document.getElementById('rz-file');
        if (inp) inp.click();
        break;
      }

      case 'rz-remove-image':
        rz.image = null;
        renderAdminRedZone();
        break;

      case 'rz-save': {
        const wrap = document.getElementById('admin-rz-editor');
        if (!wrap) return;
        const val = sel => {
          const el = wrap.querySelector(`[data-rz-field="${sel}"]`);
          return el ? el.value.trim() : '';
        };
        rz.name = { ar: val('name-ar'), en: val('name-en'), fr: val('name-fr') };
        rz.desc = { ar: val('desc-ar'), en: val('desc-en'), fr: val('desc-fr') };
        persistAndRefresh();
        toast(I18N.pick(window.UG_DATA.ui.admin.saved));
        break;
      }
    }
  }

  async function onRzFileChange(file) {
    if (!file) return;
    const ui = window.UG_DATA.ui.admin;

    if (file.size > RZ_MAX_INPUT_SIZE) {
      alert(I18N.pick(ui.szTooBig));
      return;
    }
    if (!/^image\/(png|jpe?g|webp)$/i.test(file.type)) {
      alert(I18N.pick(ui.szBadType));
      return;
    }

    try {
      const dataUrl = await processRedZoneImage(file);
      getRedZone().image = dataUrl;
      renderAdminRedZone();
    } catch (e) {
      console.error('Failed to process red-zone image:', e);
      alert('Could not process the image: ' + (e.message || e));
    }
  }

  // Same pipeline as the safe-zone processor but with the larger
  // RZ_MAX_DIM_PX (1600 vs 1200) so the hero image stays crisp.
  function processRedZoneImage(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const ratio = Math.min(1, RZ_MAX_DIM_PX / Math.max(img.width, img.height));
          const w = Math.round(img.width * ratio);
          const h = Math.round(img.height * ratio);
          const canvas = document.createElement('canvas');
          canvas.width = w; canvas.height = h;
          const ctx = canvas.getContext('2d');
          ctx.fillStyle = '#0a0c10';
          ctx.fillRect(0, 0, w, h);
          ctx.drawImage(img, 0, 0, w, h);
          try { resolve(canvas.toDataURL('image/jpeg', RZ_JPEG_QUALITY)); }
          catch (e) { reject(e); }
        };
        img.onerror = () => reject(new Error('Could not decode image'));
        img.src = reader.result;
      };
      reader.onerror = () => reject(new Error('Could not read file'));
      reader.readAsDataURL(file);
    });
  }

  /* ===================================================================
     PERSISTENCE
     =================================================================== */

  function persistLocal() {
    localStorage.setItem(RULES_STORE_KEY, JSON.stringify(window.UG_DATA.rules));
    localStorage.setItem(CATS_STORE_KEY,  JSON.stringify(window.UG_DATA.categories));
    localStorage.setItem(Q_STORE_KEY,     JSON.stringify(window.UG_DATA.questions || []));
    try {
      localStorage.setItem(SZ_STORE_KEY,  JSON.stringify(window.UG_DATA.safeZones || []));
      localStorage.setItem(RZ_STORE_KEY,  JSON.stringify(window.UG_DATA.redZone || {}));
    } catch (e) {
      // localStorage has ~5-10MB cap; if photos make us exceed it, warn the user.
      console.warn('Could not save safe zones locally — likely localStorage quota exceeded:', e);
      alert('Warning: your browser ran out of local storage. Safe-zone images are too big to cache offline. They will still save to the server, but consider using smaller images.');
    }
  }

  async function persistAndRefresh() {
    persistLocal();

    // Try to save to backend (if deployed)
    try {
      await fetch(API_RULES, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer ' + token
        },
        body: JSON.stringify({
          rules: window.UG_DATA.rules,
          categories: window.UG_DATA.categories,
          questions: window.UG_DATA.questions || [],
          safeZones: window.UG_DATA.safeZones || [],
          redZone: window.UG_DATA.redZone || null
        })
      });
    } catch (_) { /* offline ok */ }

    renderAdminCats();
    renderAdminCatFilter();
    renderAdminRules();
    renderAdminQuestions();
    renderAdminSafeZones();
    renderAdminRedZone();
    notifyDataChanged();
  }

  function notifyDataChanged() {
    document.dispatchEvent(new CustomEvent('ug-data-changed'));
  }

  function toast(msg) {
    const t = document.getElementById('toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toast._tid);
    toast._tid = setTimeout(() => t.classList.remove('show'), 2400);
  }

  function escapeHTML(s) {
    return String(s || '').replace(/[&<>"']/g, m =>
      ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  }
  function escapeAttr(s) { return escapeHTML(s); }

  return { init };
})();
