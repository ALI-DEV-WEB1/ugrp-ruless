# UNDERGROUND RP

A premium, cinematic FiveM roleplay-server site for **Underground RP** — built as a high-end onboarding experience rather than a boring rules page.

```
✦ 80+ rules · 3 languages · 20-question RP exam · Hidden admin panel
```

---

## Feature Tour

- **Multi-language** — Arabic (with full RTL), English, French. One-tap switcher, choice persisted in localStorage, every UI string translated dynamically.
- **Interactive rulebook** — searchable, category-filterable, glassmorphism cards with cursor-tracking spotlight.
- **20-question RP exam** — questions randomized from a 50+ bank each session, options shuffled per question, 10-minute timer, score ring, confetti on pass, full per-question review with explanations.
- **Hidden admin panel** — secret admin code via Netlify env var, CRUD on rules, reorder/toggle/edit/delete, live preview, persists to Netlify Blobs.
- **Premium UI** — animated particle canvas with connecting lines, custom cursor, smooth scroll, scroll-reveal, boot loader, animated nav, glass cards, neon gradients, fully responsive.
- **Production-grade** — strict CSP, security headers, code-split modules, constant-time auth comparison, HMAC-signed tokens with expiry.

---

## Project Structure

```
underground-rp/
├── index.html                 # Main page (hero, rules, meta, exam, footer, modals)
├── assets/
│   ├── UG-banner.png          # Hero background
│   └── UG-logo.png            # Logo used in nav, footer, boot
├── css/
│   └── style.css              # All styling
├── js/
│   ├── data.js                # Rules + translations + quiz question bank (the source of truth)
│   ├── i18n.js                # Language switcher / RTL handling
│   ├── quiz.js                # 20-question exam engine + timer + review
│   ├── admin.js               # Admin panel CRUD (rules, categories, exam questions) + auth
│   ├── staff.js               # Staff menu auth + exam gateway
│   └── app.js                 # Boot, particles, navbar, rendering, animations, page router
├── netlify/
│   └── functions/
│       ├── admin-login.js     # POST { code } → { token }    (uses ADMIN_CODE env var)
│       ├── staff-login.js     # POST { code } → { token }    (uses STAFF_CODE env var)
│       └── rules.js           # GET / POST rules + categories + questions (auth required)
├── netlify.toml               # Deploy config + headers + redirects
├── package.json               # Function deps (@netlify/blobs)
├── .env.example               # Env-var template
└── .gitignore
```

---

## Quick Start (Local)

```bash
# 1) Install function deps (only needed if you want the live admin backend)
npm install

# 2) Set env vars
cp .env.example .env
# then edit .env and set ADMIN_CODE + ADMIN_SECRET

# 3) Run locally
#    Option A — Pure static (no backend functions)
python3 -m http.server 8000
#    → open http://localhost:8000

#    Option B — Full Netlify dev (functions + frontend)
npm install -g netlify-cli
netlify dev
#    → open http://localhost:8888
```

> **Note**: without the Netlify backend, the admin panel still works — edits persist to the browser's localStorage. With the backend deployed, edits sync to Netlify Blobs and propagate to all visitors.

---

## Deploy to Netlify

### Option 1 — Drag & drop (fastest)
1. Build/zip the entire `underground-rp/` folder.
2. Open https://app.netlify.com → drag the folder onto the dashboard.
3. **Site settings → Environment variables**, add:
   - `ADMIN_CODE` — your secret admin password (opens the Admin Panel)
   - `STAFF_CODE` — your secret staff password (opens the Staff Menu, which gates the exam)
   - `ADMIN_SECRET` — a long random string (use `openssl rand -hex 48`) — signs both admin and staff tokens
4. Site goes live. The admin panel and staff menu work after env vars are set.

### Option 2 — Git-based (recommended)
1. Push this project to GitHub.
2. https://app.netlify.com → **New site from Git** → select repo.
3. Build settings: **leave both empty** — it's a static site, no build step.
4. Add the env vars as above.
5. Deploy.

### Option 3 — Netlify CLI
```bash
netlify login
netlify init           # link to a site
netlify env:set ADMIN_CODE       'your-strong-admin-code'
netlify env:set STAFF_CODE       'your-strong-staff-code'
netlify env:set ADMIN_SECRET     "$(openssl rand -hex 48)"
netlify deploy --prod
```

---

## Using the Admin Panel

1. On the **Home** page, scroll past the stats. You'll see two small buttons: **Staff Menu** and **Admin Menu**.
2. Click **Admin Menu** and enter the `ADMIN_CODE` you configured in Netlify env vars.
3. The full admin dashboard opens with three sections:
   - **Categories** — create/rename/delete rule categories like "Police Rules" or "Mafia Rules".
   - **Rules** — inline editing, reordering, toggling active/inactive, in all three languages. New rules show a clean per-category number (e.g. `#01 · Mafia`) — not the internal id.
   - **Exam Questions** — write the questions that will appear in the staff exam. Each question has 3-language text, 4 options × 3 languages, a "correct answer" radio, and a 3-language explanation. The exam picks 20 of these at random per session.

## Using the Staff Menu

1. On the **Home** page, click **Staff Menu** (next to the Admin button).
2. Enter the `STAFF_CODE` you configured in Netlify env vars.
3. From the Staff Menu, click **RP Readiness Exam** to start the 20-question exam.
4. The `#exam` route is gated: anyone who tries to reach it without a valid staff session is bounced back to Home with a "staff access only" toast.

> Every change you make in the Admin Panel saves automatically to Netlify Blobs (cloud) and to localStorage (offline cache). Inline rule actions: **Edit**, **Toggle** active/inactive, **↑ ↓** reorder, **Delete**.

> The Admin and Staff buttons are tucked at the bottom of the Home page, not in the main nav. Even if someone clicks them, they get a login modal — no panel access without the code.

---

## Security Notes

- **Admin code** is compared in constant time (`crypto.timingSafeEqual`) to resist timing attacks.
- **Session tokens** are HMAC-signed with `ADMIN_SECRET` and expire after 4 hours.
- A **600 ms artificial delay** is applied on wrong-code attempts to discourage brute force.
- **CSP, X-Frame-Options, Referrer-Policy** are applied to every response via `netlify.toml`.
- `ADMIN_CODE` and `ADMIN_SECRET` **never appear in client-side code** — they live only in Netlify env vars and the serverless function runtime.

> **Never** commit your `.env` file. The included `.gitignore` already excludes it.

---

## Customization

### Adding/editing a rule from the editor
Use the admin panel — it's the intended workflow.

### Adding/editing translations (UI strings)
Open `js/data.js` → top section `ui:` — each string is a `{ ar, en, fr }` object.

### Adding more quiz questions
Open `js/data.js` → `questions:` array. Each question is:
```js
{
  id: "qXX", topic: "category",
  q: { ar: "...", en: "...", fr: "..." },
  options: {
    ar: ["...", "...", "...", "..."],
    en: ["...", "...", "...", "..."],
    fr: ["...", "...", "...", "..."]
  },
  correct: 0,   // index of the correct option (same across all 3 languages)
  explain: { ar: "...", en: "...", fr: "..." }
}
```

### Changing the brand palette
Open `css/style.css` → `:root` block. Variables: `--neon` (electric cyan), `--amber` (Underground yellow), `--bg-0` (background), etc.

---

## Browser Support

Tested on the latest two versions of Chrome, Firefox, Safari, and Edge. Uses modern features: CSS variables, IntersectionObserver, fetch, `crypto.subtle`, backdrop-filter. Reduced-motion is respected.

---

## License

Private project for Underground RP. All rights reserved.
