/* ============================================================
   UNDERGROUND RP — MAIN APP
   - Boot loader
   - Animated particle background
   - Stylish cursor glow (overlays the native system cursor)
   - Navbar + mobile menu
   - SPA-style page router (Home / Rules / Exam / Server)
   - Discord link wiring (from <meta name="ug-discord-invite">)
   - Rules filtering & rendering (uses dynamic categories)
   - Stat counter animation
   ============================================================ */

const App = (() => {
  /* The 4 "pages" of the SPA (admin opens as an overlay, not a page). */
  const PAGES = ['home', 'rules', 'safezones', 'redzone', 'limits', 'warns', 'exam', 'about'];
  const DEFAULT_PAGE = 'home';

  let _cat = 'all';
  let _query = '';

  function init() {
    I18N.init();

    boot();
    particles();
    cursor();
    wireDiscord();
    nav();
    wirePageRouter();

    // Register data-change listeners BEFORE Admin.init() so that the async
    // fetchRulesFromServer() inside Admin.init() (and any immediate
    // localStorage-driven refresh) can trigger a public re-render.
    document.addEventListener('langchange', () => {
      renderCategoryTabs();
      renderRules();
      renderMeta();
    });
    document.addEventListener('ug-data-changed', () => {
      renderCategoryTabs();
      renderRules();
      renderMeta();
    });

    // Admin.init() must run BEFORE the first render so any custom categories
    // / rules stored in localStorage are loaded into window.UG_DATA before
    // the public Rules page is built. Without this, the tabs render from the
    // bundled defaults in data.js and custom categories never appear.
    Admin.init();

    renderCategoryTabs();
    renderRules();
    renderMeta();
    wireRulesSearch();
    wireExam();
    revealOnScroll();
    countStats();

    // Initial page from URL hash (#rules, #exam...) or default
    const initial = (location.hash || '').replace('#', '');
    showPage(PAGES.includes(initial) ? initial : DEFAULT_PAGE, /*initial*/ true);
  }

  /* ---------- Discord links ---------- */
  function wireDiscord() {
    const meta = document.querySelector('meta[name="ug-discord-invite"]');
    const metaUrl = (meta && meta.content && !/YOUR-INVITE-HERE/i.test(meta.content))
      ? meta.content
      : null;

    document.querySelectorAll('#discord-cta-home, #discord-cta-server').forEach(a => {
      // If the HTML already has a real Discord URL hardcoded, leave it alone.
      // Otherwise fall back to the meta tag.
      const current = a.getAttribute('href') || '';
      const hasHardcodedUrl = /^https?:\/\/(www\.)?(discord\.gg|discord\.com)\//i.test(current);

      if (!hasHardcodedUrl) {
        if (metaUrl) {
          a.href = metaUrl;
        } else {
          a.href = '#';
          a.addEventListener('click', e => {
            e.preventDefault();
            toast('Set your Discord invite URL in index.html.');
          });
          return;
        }
      }

      // Ultimate safety net: force navigation on click, bypassing any handler
      // that might call preventDefault on this element.
      a.addEventListener('click', e => {
        const href = a.getAttribute('href');
        if (href && /^https?:\/\//i.test(href)) {
          e.stopPropagation();
          // Let the native click do its work; if for any reason it doesn't,
          // the line below forces it.
          setTimeout(() => { window.location.href = href; }, 0);
        }
      });
    });
  }

  /* ---------- Boot loader ---------- */
  function boot() {
    const bootEl = document.getElementById('boot');
    window.addEventListener('load', () => {
      setTimeout(() => bootEl.classList.add('gone'), 700);
    });
    // Failsafe
    setTimeout(() => bootEl.classList.add('gone'), 3000);
  }

  /* ---------- Particles ---------- */
  function particles() {
    const c = document.getElementById('particles');
    const ctx = c.getContext('2d');
    let W, H, parts;

    function resize() {
      W = c.width = window.innerWidth;
      H = c.height = window.innerHeight;
      const count = Math.min(80, Math.floor(W * H / 22000));
      parts = Array.from({ length: count }, () => spawn());
    }
    function spawn() {
      return {
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - .5) * .3,
        vy: (Math.random() - .5) * .3,
        r: Math.random() * 1.8 + .4,
        a: Math.random() * .5 + .2,
        c: Math.random() > .55 ? '#00e5ff' : '#ffc107'
      };
    }
    function tick() {
      ctx.clearRect(0, 0, W, H);
      parts.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = W;
        if (p.x > W) p.x = 0;
        if (p.y < 0) p.y = H;
        if (p.y > H) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.c;
        ctx.globalAlpha = p.a;
        ctx.shadowColor = p.c;
        ctx.shadowBlur = 8;
        ctx.fill();
      });
      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;

      for (let i = 0; i < parts.length; i++) {
        for (let j = i + 1; j < parts.length; j++) {
          const dx = parts[i].x - parts[j].x;
          const dy = parts[i].y - parts[j].y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 14000) {
            ctx.beginPath();
            ctx.moveTo(parts[i].x, parts[i].y);
            ctx.lineTo(parts[j].x, parts[j].y);
            ctx.strokeStyle = 'rgba(0, 229, 255, ' + (1 - d2 / 14000) * 0.12 + ')';
            ctx.lineWidth = .6;
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(tick);
    }
    resize();
    window.addEventListener('resize', resize);
    tick();
  }

  /* ---------- Cursor: native system cursor + subtle glow trail ----------
     Goal: keep the classic OS arrow / pointer cursor (so users always
     know what they're hovering) while adding a stylish accent glow
     that softly follows the mouse.
     ----------------------------------------------------------------- */
  function cursor() {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    if (window.innerWidth < 900) return;

    const glow = document.createElement('div');
    glow.className = 'cursor-glow';
    const dot = document.createElement('div');
    dot.className = 'cursor-dot';
    document.body.append(glow, dot);

    let mx = 0, my = 0;       // raw mouse pos
    let gx = 0, gy = 0;       // smoothed glow pos

    window.addEventListener('mousemove', e => {
      mx = e.clientX;
      my = e.clientY;
      // Dot tracks exactly — feels precise next to the system arrow tip
      dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%, -50%)`;
    });

    function tick() {
      gx += (mx - gx) * 0.18;
      gy += (my - gy) * 0.18;
      glow.style.transform = `translate(${gx}px, ${gy}px) translate(-50%, -50%)`;
      requestAnimationFrame(tick);
    }
    tick();

    // Hover state changes accent color
    const hoverSelector = 'a, button, .clickable, [role="button"], input, textarea, select, .exam-option, .rule-card, .stat, .cat-tab';
    function bindHover(el) {
      if (el._cursorBound) return;
      el._cursorBound = true;
      el.addEventListener('mouseenter', () => { glow.classList.add('hov'); dot.classList.add('hov'); });
      el.addEventListener('mouseleave', () => { glow.classList.remove('hov'); dot.classList.remove('hov'); });
    }
    document.querySelectorAll(hoverSelector).forEach(bindHover);

    // Re-bind when DOM changes (rules grid, admin lists, etc.)
    const obs = new MutationObserver(() => {
      document.querySelectorAll(hoverSelector).forEach(bindHover);
    });
    obs.observe(document.body, { childList: true, subtree: true });

    // Hide on document leave / show on enter
    window.addEventListener('mouseout', e => {
      if (!e.relatedTarget) { glow.style.opacity = 0; dot.style.opacity = 0; }
    });
    window.addEventListener('mouseover', () => {
      glow.style.opacity = ''; dot.style.opacity = '';
    });
  }

  /* ---------- Nav: language switch + mobile menu ---------- */
  function nav() {
    // Language buttons
    document.querySelectorAll('[data-lang-btn]').forEach(btn => {
      btn.addEventListener('click', () => I18N.set(btn.dataset.langBtn));
    });

    // Mobile menu
    const toggle = document.querySelector('.menu-toggle');
    const links  = document.querySelector('.nav-links');
    toggle.addEventListener('click', () => {
      toggle.classList.toggle('open');
      links.classList.toggle('open');
    });
    // Close mobile menu when a nav link is tapped (the page change is wired separately)
    links.addEventListener('click', e => {
      if (e.target.classList && e.target.classList.contains('nav-link')) {
        toggle.classList.remove('open');
        links.classList.remove('open');
      }
    });
  }

  /* ---------- SPA-style page router ----------
     Every element with [data-page="<name>"] becomes a navigator.
     showPage('rules') hides all .page sections and shows the matching one.
     Updates URL hash and active nav state.
     ----------------------------------------------------------------- */
  function wirePageRouter() {
    document.body.addEventListener('click', e => {
      const trigger = e.target.closest('[data-page]');
      if (!trigger) return;
      const pg = trigger.dataset.page;
      if (!PAGES.includes(pg)) return;
      e.preventDefault();
      showPage(pg);
    });

    window.addEventListener('hashchange', () => {
      const h = (location.hash || '').replace('#', '');
      if (PAGES.includes(h)) showPage(h);
    });
  }

  function showPage(name, isInitial) {
    if (!PAGES.includes(name)) name = DEFAULT_PAGE;

    // The exam page is staff-only. If someone tries to reach it directly
    // (typing #exam, deep link, bookmark) without a valid staff session,
    // bounce them back to home and prompt the staff login.
    if (name === 'exam' && !hasStaffSession()) {
      toast(I18N.pick(window.UG_DATA.ui.staff.locked));
      if (window.Staff && typeof window.Staff.openLogin === 'function') {
        // Defer slightly so the toast registers visually before the modal.
        setTimeout(() => window.Staff.openLogin(), 200);
      }
      name = DEFAULT_PAGE;
    }

    document.querySelectorAll('.page').forEach(p => {
      p.classList.toggle('active', p.dataset.page === name);
    });

    // Update nav active state
    document.querySelectorAll('.nav-link[data-page]').forEach(l => {
      l.classList.toggle('active', l.dataset.page === name);
    });
    // The Admin nav-link is never marked active by page routing
    const adminLink = document.getElementById('admin-link');
    if (adminLink) adminLink.classList.remove('active');

    // Update URL hash (without scroll jump)
    if (!isInitial && location.hash !== '#' + name) {
      history.replaceState(null, '', '#' + name);
    }

    // Scroll to top of page for a clean read
    window.scrollTo({ top: 0, behavior: isInitial ? 'auto' : 'smooth' });

    // Re-trigger reveal animations for items in the now-visible page
    requestAnimationFrame(() => {
      document.querySelectorAll('.page.active .reveal').forEach((el, i) => {
        // Force re-add so animation replays on each navigation
        el.classList.remove('in');
        setTimeout(() => el.classList.add('in'), 60 + i * 25);
      });
    });
  }

  function hasStaffSession() {
    try { return !!sessionStorage.getItem('ug_staff_token'); }
    catch (_) { return false; }
  }

  /* ---------- Category tabs on the public Rules page ----------
     Tabs are now built dynamically from window.UG_DATA.categories
     so any custom category added in the admin shows up here.
     ----------------------------------------------------------------- */
  function renderCategoryTabs() {
    const wrap = document.getElementById('cat-tabs');
    if (!wrap) return;
    const cats = window.UG_DATA.categories || [];

    wrap.innerHTML = '';
    const allBtn = document.createElement('button');
    allBtn.className = 'cat-tab clickable' + (_cat === 'all' ? ' active' : '');
    allBtn.dataset.cat = 'all';
    allBtn.textContent = 'ALL';
    wrap.appendChild(allBtn);

    cats.forEach(c => {
      const btn = document.createElement('button');
      btn.className = 'cat-tab clickable' + (_cat === c.id ? ' active' : '');
      btn.dataset.cat = c.id;
      btn.textContent = labelForCategory(c);
      wrap.appendChild(btn);
    });

    wrap.querySelectorAll('.cat-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        _cat = btn.dataset.cat;
        wrap.querySelectorAll('.cat-tab').forEach(b => b.classList.toggle('active', b === btn));
        renderRules();
      });
    });
  }

  /* Built-in categories also have trilingual labels in ui.categories.
     Custom ones just use their plain `label` field (single-language). */
  function labelForCategory(c) {
    if (c.builtin && window.UG_DATA.ui.categories && window.UG_DATA.ui.categories[c.id]) {
      return I18N.pick(window.UG_DATA.ui.categories[c.id]);
    }
    return c.label || c.id;
  }

  /* ---------- Rules rendering ---------- */
  function renderRules() {
    const grid = document.getElementById('rules-grid');
    if (!grid) return;
    const rules = (window.UG_DATA.rules || []).filter(r => r.active !== false);
    const cats = window.UG_DATA.categories || [];
    const builtinIds = new Set(cats.filter(c => c.builtin).map(c => c.id));
    const q = _query.trim().toLowerCase();

    const filtered = rules.filter(r => {
      const catOk = _cat === 'all' || r.cat === _cat;
      if (!catOk) return false;
      if (!q) return true;
      const t = ((r.text.ar || '') + ' ' + (r.text.en || '') + ' ' + (r.text.fr || '')).toLowerCase();
      return t.includes(q);
    });

    grid.innerHTML = '';

    if (filtered.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'rules-empty';
      empty.textContent = I18N.pick(window.UG_DATA.ui.rules.noResults);
      grid.appendChild(empty);
      return;
    }

    const catCounts = {};
    filtered.forEach((r) => {
      catCounts[r.cat] = (catCounts[r.cat] || 0) + 1;
      const card = document.createElement('article');
      const catClass = builtinIds.has(r.cat) ? ('cat-' + r.cat) : 'cat-custom';
      card.className = 'rule-card ' + catClass + ' reveal';
      card.style.setProperty('--mx', '50%');
      card.style.setProperty('--my', '0%');

      const catObj = cats.find(c => c.id === r.cat);
      const catLabel = catObj ? labelForCategory(catObj) : r.cat;
      card.innerHTML = `
        <span class="rule-num">${escapeHTML(catLabel)} · ${String(catCounts[r.cat]).padStart(2, '0')}</span>
        <p class="rule-text">${escapeHTML(I18N.pick(r.text))}</p>
      `;

      card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        card.style.setProperty('--mx', x + '%');
        card.style.setProperty('--my', y + '%');
      });

      grid.appendChild(card);
    });

    requestAnimationFrame(() => {
      grid.querySelectorAll('.reveal').forEach((el, i) => {
        setTimeout(() => el.classList.add('in'), i * 25);
      });
    });
  }

  function wireRulesSearch() {
    const search = document.getElementById('rules-search');
    if (search) {
      search.addEventListener('input', e => {
        _query = e.target.value;
        renderRules();
      });
    }
  }

  /* ---------- Meta info rendering ---------- */
  function renderMeta() {
    const meta = window.UG_DATA.meta;
    const lang = I18N.get();

    const robEl = document.getElementById('meta-robberies');
    if (robEl) {
      robEl.innerHTML = meta.robberyLimits.map(r =>
        `<li><span>${r.name}</span><b>${r.min}-${r.max} · ${r.preTornado}min</b></li>`
      ).join('');
    }

    // (Safe zones moved to their own page — see renderSafeZones below.)

    const warnEl = document.getElementById('meta-warns');
    if (warnEl) {
      warnEl.innerHTML = meta.warnSystem.map(w =>
        `<li><span>${w.lvl}</span><b>${escapeHTML(I18N.pick(w.penalty))}</b></li>`
      ).join('');
    }

    const casesEl = document.getElementById('meta-cases');
    if (casesEl) {
      casesEl.innerHTML = `
        <li><span>Players</span><b>${meta.openCases.players} MAX</b></li>
        <li><span>Police</span><b>${meta.openCases.police} MAX</b></li>
      `;
    }

    // The safe zones page lives on its own route — render it whenever
    // meta is re-rendered (language switch, admin update, initial boot).
    renderSafeZones();
    renderRedZone();
  }

  /* ---------- Safe Zones page ----------
     Public-facing gallery rendered from window.UG_DATA.safeZones.
     Each card shows the photo (or a placeholder) + localized name + desc.
     Clicking opens a lightbox with the full-size image. */
  function renderSafeZones() {
    const grid = document.getElementById('safezone-grid');
    const empty = document.getElementById('safezone-empty');
    if (!grid) return;

    const zones = Array.isArray(window.UG_DATA.safeZones) ? window.UG_DATA.safeZones : [];

    if (zones.length === 0) {
      grid.innerHTML = '';
      if (empty) empty.hidden = false;
      return;
    }
    if (empty) empty.hidden = true;

    grid.innerHTML = zones.map(z => {
      const name = escapeHTML(I18N.pick(z.name) || '');
      const desc = escapeHTML(I18N.pick(z.desc) || '');
      const hasImg = !!z.image;

      const img = hasImg
        ? `<img class="sz-card-img" src="${escapeAttr(z.image)}" alt="${name}" loading="lazy">`
        : `<div class="sz-card-img sz-card-img-placeholder" aria-hidden="true">
             <svg width="44" height="44" viewBox="0 0 24 24" fill="none">
               <path d="M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6l8-4z"
                     stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
               <circle cx="12" cy="11" r="2.5" stroke="currentColor" stroke-width="1.5"/>
             </svg>
           </div>`;

      return `
        <article class="sz-card clickable" data-sz-id="${escapeAttr(z.id)}"${hasImg ? '' : ' data-no-image="1"'}>
          ${img}
          <div class="sz-card-body">
            <h3 class="sz-card-name">${name}</h3>
            ${desc ? `<p class="sz-card-desc">${desc}</p>` : ''}
          </div>
        </article>
      `;
    }).join('');

    // Wire lightbox: clicking a card with an image opens it full-size.
    grid.querySelectorAll('.sz-card[data-sz-id]').forEach(card => {
      card.addEventListener('click', () => {
        const id = card.dataset.szId;
        const z = zones.find(x => x.id === id);
        if (!z || !z.image) return;
        openSafeZoneLightbox(z);
      });
    });
  }

  function openSafeZoneLightbox(z) {
    const bg = document.getElementById('sz-lightbox');
    const img = document.getElementById('sz-lightbox-img');
    const cap = document.getElementById('sz-lightbox-caption');
    if (!bg || !img) return;
    img.src = z.image;
    img.alt = I18N.pick(z.name) || '';
    if (cap) {
      const name = I18N.pick(z.name) || '';
      const desc = I18N.pick(z.desc) || '';
      cap.innerHTML = `<strong>${escapeHTML(name)}</strong>${desc ? ' — ' + escapeHTML(desc) : ''}`;
    }
    bg.classList.add('open');

    // Click outside the image (on the dark backdrop) also closes the lightbox.
    // Wire once — guarded by a flag we stick on the element.
    if (!bg._wired) {
      bg.addEventListener('click', e => {
        if (e.target === bg) bg.classList.remove('open');
      });
      // Escape key also closes it.
      document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && bg.classList.contains('open')) {
          bg.classList.remove('open');
        }
      });
      bg._wired = true;
    }
  }

  /* ---------- Red Zone page ----------
     A single hero card: large 16:9 image (or a placeholder if no upload yet),
     then the zone's name and description below. Clicking the image opens
     the same lightbox used by Safe Zones, so users can really inspect the
     map at full size. */
  function renderRedZone() {
    const wrap = document.getElementById('redzone-wrap');
    if (!wrap) return;

    const rz = window.UG_DATA.redZone || {};
    const name = escapeHTML(I18N.pick(rz.name) || '');
    const desc = escapeHTML(I18N.pick(rz.desc) || '');
    const hasImg = !!rz.image;

    if (!hasImg && !name && !desc) {
      // Truly empty state — show the placeholder card.
      wrap.innerHTML = `
        <div class="redzone-empty">
          <svg width="44" height="44" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6l8-4z"
                  stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
          </svg>
          <p>${escapeHTML(I18N.pick(window.UG_DATA.ui.redzone.empty))}</p>
        </div>
      `;
      return;
    }

    const img = hasImg
      ? `<img class="rz-hero-img" src="${escapeAttr(rz.image)}" alt="${name}" data-rz-clickable="1">`
      : `<div class="rz-hero-img rz-hero-img-placeholder" aria-hidden="true">
           <svg width="64" height="64" viewBox="0 0 24 24" fill="none">
             <path d="M3 17l5-5 4 4 5-5 4 4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
             <circle cx="8.5" cy="8.5" r="1.5" stroke="currentColor" stroke-width="1.4"/>
             <rect x="3" y="4" width="18" height="16" rx="2" stroke="currentColor" stroke-width="1.4"/>
           </svg>
           <span>${escapeHTML(I18N.pick(window.UG_DATA.ui.redzone.noImage))}</span>
         </div>`;

    wrap.innerHTML = `
      <article class="rz-card">
        ${img}
        <div class="rz-card-body">
          <h3 class="rz-card-name">${name}</h3>
          ${desc ? `<p class="rz-card-desc">${desc}</p>` : ''}
        </div>
      </article>
    `;

    // Click the photo → reuse the safe-zone lightbox for the full-size view
    if (hasImg) {
      const heroImg = wrap.querySelector('[data-rz-clickable="1"]');
      if (heroImg) {
        heroImg.addEventListener('click', () => {
          openSafeZoneLightbox({ image: rz.image, name: rz.name, desc: rz.desc });
        });
      }
    }
  }

  /* ---------- Exam wiring ---------- */
  function wireExam() {
    document.getElementById('exam-start').addEventListener('click', () => Quiz.start());
    document.getElementById('exam-next').addEventListener('click',  () => Quiz.next());
    document.getElementById('exam-prev').addEventListener('click',  () => Quiz.prev());
    document.getElementById('exam-retry').addEventListener('click', () => Quiz.retry());
    document.getElementById('exam-review-toggle').addEventListener('click', () => {
      const wrap = document.getElementById('exam-review');
      const hidden = wrap.style.display === 'none' || wrap.style.display === '';
      wrap.style.display = hidden ? 'flex' : 'none';
      wrap.style.flexDirection = 'column';
    });
  }

  /* ---------- Reveal on scroll ---------- */
  function revealOnScroll() {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach(el => io.observe(el));
  }

  /* ---------- Stat counter ---------- */
  function countStats() {
    const els = document.querySelectorAll('[data-count]');
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        const el = e.target;
        const end = parseInt(el.dataset.count, 10);
        const suffix = el.dataset.suffix || '';
        const dur = 1400;
        const t0 = performance.now();
        function step(t) {
          const p = Math.min(1, (t - t0) / dur);
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = Math.floor(eased * end) + suffix;
          if (p < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
        io.unobserve(el);
      });
    }, { threshold: 0.5 });
    els.forEach(el => io.observe(el));
  }

  /* ---------- Helpers ---------- */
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
  // For attribute values, the same escaping is safe (and stricter than needed
  // for text content). Used in templated HTML for image src, data-* attrs, etc.
  function escapeAttr(s) { return escapeHTML(s); }

  return { init, renderRules, renderMeta, renderCategoryTabs, showPage, toast };
})();

// Expose globally so the Staff module can navigate via App.showPage('exam').
window.App = App;

document.addEventListener('DOMContentLoaded', App.init);
