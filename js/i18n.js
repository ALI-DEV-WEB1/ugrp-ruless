/* ============================================================
   UNDERGROUND RP — INTERNATIONALIZATION (i18n)
   Supports: Arabic (RTL), English (LTR), French (LTR)
   ============================================================ */

const I18N = (() => {
  const KEY = 'ug_lang';
  const SUPPORTED = ['ar', 'en', 'fr'];
  const DEFAULT = 'en';

  let current = DEFAULT;

  function init() {
    const stored = localStorage.getItem(KEY);
    const browser = (navigator.language || 'en').slice(0, 2).toLowerCase();
    current = stored && SUPPORTED.includes(stored)
      ? stored
      : (SUPPORTED.includes(browser) ? browser : DEFAULT);
    apply();
  }

  function set(lang) {
    if (!SUPPORTED.includes(lang)) return;
    current = lang;
    localStorage.setItem(KEY, lang);
    apply();
    // notify any listeners (quiz, rules render, etc.)
    document.dispatchEvent(new CustomEvent('langchange', { detail: lang }));
  }

  function get() { return current; }

  /* Apply language: dir, lang attribute, UI strings */
  function apply() {
    const html = document.documentElement;
    html.lang = current;
    html.dir = current === 'ar' ? 'rtl' : 'ltr';

    // Update lang-switch active state
    document.querySelectorAll('[data-lang-btn]').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.langBtn === current);
    });

    // Translate all elements with data-i18n="path.to.key"
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const path = el.dataset.i18n;
      const val = resolve(path);
      if (val) el.textContent = val;
    });

    // Translate placeholders
    document.querySelectorAll('[data-i18n-ph]').forEach(el => {
      const val = resolve(el.dataset.i18nPh);
      if (val) el.placeholder = val;
    });

    // Translate aria-label
    document.querySelectorAll('[data-i18n-aria]').forEach(el => {
      const val = resolve(el.dataset.i18nAria);
      if (val) el.setAttribute('aria-label', val);
    });
  }

  /* Resolve a dotted path against window.UG_DATA.ui */
  function resolve(path) {
    const parts = path.split('.');
    let node = window.UG_DATA && window.UG_DATA.ui;
    for (const p of parts) {
      if (node == null) return null;
      node = node[p];
    }
    if (node && typeof node === 'object' && node[current]) return node[current];
    return null;
  }

  /* Pick the right language string from a {ar,en,fr} object */
  function pick(triLang) {
    if (!triLang) return '';
    return triLang[current] || triLang[DEFAULT] || '';
  }

  return { init, set, get, apply, pick };
})();
