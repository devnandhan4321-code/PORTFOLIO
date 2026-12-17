# Devnandhan — Portfolio (React + Django REST Framework)

**Live:** <https://dev-portfolio.devnandhan4321.workers.dev> · built statically from `frontend/` and deployed by Cloudflare Workers Builds on every push to `main`.

An interactive personal portfolio: dark editorial layout, cobalt-blue atmosphere, restrained red accents,
oversized type and motion that can be switched off. The React UI reads its content from the Django REST API
and falls back to local content if the API is unavailable, so the page is never blank.

The earlier README is kept verbatim in [`README.previous.md`](README.previous.md).
Code that replaced earlier code is annotated with `previous:` comments and wrapped in `#new` blocks
(see [Code conventions](#code-conventions)).

## Sections

`Header` → `Hero` → `Marquee` → `Work` → `Skills` → `About` → `Background` → `Contact` → `Footer`,
plus overlays: project dialog, `⌘K` / `Ctrl K` command palette, toast, skip link and an error boundary.

Highlights:

- Filterable project index; every project opens an accessible dialog (focus trap, scroll lock, `Esc`).
- Command palette for navigation, projects and quick actions (copy email, GitHub, motion preference).
- Keyboard-accessible skills tabs (arrow keys, `Home`/`End`, roving `tabindex`) that link back to projects.
- Contact form with inline validation, an error summary and `aria-live` status. Submitting opens a
  pre-filled `mailto:` draft, so the live site needs no server; the Django `/api/contact/` endpoint is still
  available for local development.
- Sticky header with scroll progress and scroll-spy navigation; full-screen mobile menu with focus trap.
- Motion: GSAP hero entrance is a lazily loaded chunk and is skipped when the user prefers reduced motion,
  plus a footer/command-palette toggle stored in `localStorage`.

## Technology stack

### Frontend
- React 19 + Vite 6
- Plain CSS with design tokens (`src/styles.css`), no UI framework
- GSAP (dynamic `import()`, separate chunk)
- Lucide icons
- `IntersectionObserver` for reveals and scroll spy

### Backend
- Python 3.10+, Django 5.2, Django REST Framework
- `django-cors-headers`
- SQLite for local development; Django Admin for reading contact messages

Flask is not used. The frontend and backend are separate, so the React build can be hosted anywhere and
call the API over HTTPS.

## Project structure

```text
portfolio-refined/
├─ backend/
│  ├─ api/
│  │  ├─ migrations/0001_initial.py   # required: without it POST /api/contact/ fails
│  │  ├─ models.py, serializers.py, views.py, urls.py, admin.py
│  │  └─ tests.py                     # API tests
│  ├─ config/settings.py              # env-driven, production guards
│  ├─ db.sqlite3                      # local data (not for commit)
│  └─ requirements.txt
└─ frontend/
   ├─ public/                         # og-cover.jpg, favicon.png, apple-touch-icon.png
   ├─ src/
   │  ├─ components/                  # Header, Hero, Marquee, Work, Skills, About, Background,
   │  │                               # Contact, Footer, ProjectDialog, CommandPalette, Toast,
   │  │                               # CursorGlow, ErrorBoundary
   │  ├─ data/content.js              # fallback content (mirrors the API payloads)
   │  ├─ hooks/                       # usePortfolioData, useActiveSection, useReveal, useOverlay
   │  ├─ lib/api.js                   # REST client: timeout, safe JSON, field errors
   │  ├─ lib/motion.jsx               # reduced-motion provider
   │  ├─ legacy/                      # previous App.jsx + styles.css (reference only, not imported)
   │  ├─ assets/                      # WebP variants used by the page, originals kept
   │  └─ App.jsx, main.jsx, styles.css
   ├─ index.html                      # meta, Open Graph, JSON-LD, favicons
   └─ vite.config.js                  # dev proxy for /api
```

## Run locally

### 1. Backend

```powershell
cd backend
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
python manage.py migrate            # creates the contact table
python manage.py createsuperuser    # optional, for /admin/
python manage.py runserver
```

The API runs at `http://127.0.0.1:8000`.

### 2. Frontend

```powershell
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`. In development Vite proxies `/api/*` to `http://127.0.0.1:8000`
(see `vite.config.js`), so no API URL is baked into the app.

Point the proxy elsewhere if needed:

```powershell
$env:VITE_PROXY_TARGET = "http://127.0.0.1:8001"; npm run dev
```

For a build served from a different origin than the API, set `VITE_API_URL` (for example
`https://api.example.com`) in `frontend/.env`. Leave it empty when the site and API share a domain.
Restart Vite after changing `.env`.

### Build

```powershell
npm run build     # outputs frontend/dist
npm run preview
```

## Environment variables (backend)

| Variable | Default | Notes |
|---|---|---|
| `DJANGO_DEBUG` | `1` | Accepts `1/0`, `true/false`, `yes/no`, `on/off` |
| `DJANGO_SECRET_KEY` | dev key | **Required** when `DJANGO_DEBUG=0`; the app refuses to start with the dev key |
| `DJANGO_ALLOWED_HOSTS` | `127.0.0.1,localhost` | Comma-separated |
| `CORS_ALLOWED_ORIGINS` | `http://localhost:5173,http://127.0.0.1:5173` | Comma-separated; add your deployed frontend origin |
| `DJANGO_CSRF_TRUSTED_ORIGINS` | empty | Comma-separated HTTPS origins, e.g. `https://example.com` |

With `DJANGO_DEBUG=0` the project also enables HTTPS redirect, HSTS, secure cookies, a proxy SSL header
and a JSON-only API renderer.

## API endpoints

| Method | Endpoint | Purpose | Notes |
|---|---|---|---|
| GET | `/api/profile/` | Public profile | `Cache-Control: public, max-age=600` |
| GET | `/api/projects/` | Portfolio projects | Cached |
| GET | `/api/skills/` | Skills grouped by category | Cached |
| POST | `/api/contact/` | Validate and store a message | `5/hour` per client, honeypot `website` |

Contact messages are stored in SQLite and readable at `/admin/`. The form does not send email; email
delivery can be added later. The deployed static site does not call this endpoint — its contact form opens a
`mailto:` draft instead (see [DEPLOY.md](DEPLOY.md)).

Example:

```powershell
Invoke-RestMethod -Method Post -Uri http://127.0.0.1:8000/api/contact/ `
  -ContentType "application/json" `
  -Body '{"name":"Ada","email":"ada@example.com","message":"Hello from the API docs."}'
```

## Content workflow

`frontend/src/data/content.js` is the offline fallback; the API in `backend/api/views.py` is the source of
truth when the API is reachable. On the published static site the API is not called, so `content.js` is the
single source of truth there. The footer shows `REST API connected` only when the API is actually serving
content.

When you change copy, projects or skills, update both:
1. `backend/api/views.py` (`PROFILE`, `PROJECTS`, `SKILLS`).
2. `frontend/src/data/content.js` (same shape, plus section headings and education/activity lists).

Project filters are derived from the category and technologies (`ai`, `backend`) in
`frontend/src/hooks/usePortfolioData.js`; explicit `filters` arrays in `content.js` win.

## Images

The page uses pre-generated WebP variants with `srcset`:

| File | Use |
|---|---|
| `dev3-1086.webp` / `dev3-720.webp` | Hero portrait |
| `casual-960.webp` / `casual-640.webp` | About portrait |
| `public/og-cover.jpg` | Social preview (1200×630) |
| `public/favicon.png`, `public/apple-touch-icon.png` | Icons |

The original `dev3.png`, `devnandhan-hero.jpeg` and `devnandhan-casual.jpeg` are kept as sources and are
not shipped in the bundle. Regenerate variants with Pillow (`pip install pillow`) if you replace a photo,
and keep the `width`/`height` attributes in `Hero.jsx` / `About.jsx` in sync.

## Accessibility & motion

- Skip link, landmarks, visible `:focus-visible` rings, 44px minimum targets.
- Dialogs trap focus, close on `Esc`, restore focus on close and lock background scroll.
- Marquee can be paused (WCAG 2.2.2) and stops entirely for reduced motion.
- `prefers-reduced-motion` and the in-app toggle both set `html[data-motion]`, which disables animation and
  shows all reveal content immediately.

## Tests

```powershell
cd backend
python manage.py test api -v 2
```

Covers the read endpoints, a valid contact submission, invalid payloads, the honeypot and caching headers.

## Code conventions

- New or replaced code is wrapped in `#new start` / `#new end` comments, using the comment syntax of the
  file (`{/* */}` in JSX, `/* */` in CSS, `//` in JS, `#` in Python).
- The code that was replaced sits above the new block as a `previous:` comment, or is preserved verbatim in
  `frontend/src/legacy/` (`App.previous.jsx.txt`, `styles.previous.css.txt`).

## Deploy (free)

The build is fully static, so it is published on Cloudflare Pages from GitHub with zero cost and no server.
Step-by-step instructions: **[DEPLOY.md](DEPLOY.md)**.

Short version: the repo root contains `wrangler.jsonc` and a small `package.json` that builds `frontend/`.
In Cloudflare **Workers & Pages → Create → Connect to Git**, pick the repo and enter: project name
`dev-portfolio`, build command `npm run build`, deploy command `npx --yes wrangler@4 deploy`,
preview command `npx --yes wrangler@4 versions upload`, root directory left empty. Every push redeploys
automatically.

## Before publishing

1. Set `DJANGO_SECRET_KEY`, `DJANGO_DEBUG=0`, `DJANGO_ALLOWED_HOSTS`, `CORS_ALLOWED_ORIGINS` and
   `DJANGO_CSRF_TRUSTED_ORIGINS`.
2. Run `python manage.py check --deploy`. The only remaining warning is `security.W021`
   (HSTS preload); enable `SECURE_HSTS_PRELOAD` only once every subdomain is HTTPS-only.
3. Replace SQLite with a production database, configure backups and serve `collectstatic` output.
4. Delete the bundled `backend/db.sqlite3` before deploying — it contains a local superuser named `dev`
   and this machine's test messages.
5. Remove `backend/venv/`, `frontend/node_modules/` and `frontend/dist/` from any archive you publish.
6. Add the real LinkedIn URL when available (`PROFILE['socials']['linkedin']` and `content.js`).
7. After deploying, change `og:image` / `twitter:image` in `frontend/index.html` to absolute URLs
   (`https://your-domain/og-cover.jpg`); some crawlers ignore relative paths.
8. Keep `api/migrations/` in version control; it is what makes the contact endpoint work.
