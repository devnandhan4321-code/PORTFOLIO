# Publish for free — GitHub + Cloudflare Workers Builds

**Live site:** <https://dev-portfolio.devnandhan4321.workers.dev>
**Repo:** <https://github.com/devnandhan4321-code/PORTFOLIO>

The React build is fully static: no server is required to view the site. The contact form opens the
visitor's email app with a pre-filled message, so there is nothing to pay for and nothing that can go down.

Total cost: **₹0**. Total time: about 15 minutes, all of it in the browser.

---

## 1. Put the code on GitHub

Repo: <https://github.com/devnandhan4321-code/PORTFOLIO> (branch `main`).

To publish a change:

```powershell
cd portfolio-refined
git add .
git commit -m "Describe the change"
git push
```

## 2. Connect Cloudflare (Workers Builds — the current Git flow)

Cloudflare's dashboard now sets up Git-connected projects as **Workers Builds**. It asks for a build command
plus **deploy** and **preview** commands. The repo root contains `wrangler.jsonc`, which tells Wrangler to
upload only the static files in `frontend/dist`, so the setup is just filling four boxes:

1. Sign up at <https://dash.cloudflare.com/sign-up> (free, no card).
2. **Workers & Pages → Create → Import a repository / Connect to Git**, authorise GitHub and pick `PORTFOLIO`.
3. Enter exactly:

   | Field | Value |
   |---|---|
   | Project name | `dev-portfolio` *(must match `name` in `wrangler.jsonc`)* |
   | Build command | `npm run build` |
   | Deploy command | `npx --yes wrangler@4 deploy` |
   | Preview command | `npx --yes wrangler@4 versions upload` |
   | Root directory / Advanced | leave empty (repo root) |

   All commands run from the **repo root**. The root `package.json` script `build` delegates to
   `frontend/` (`npm --prefix frontend install && npm --prefix frontend run build`), so `npm run build`
   works without changing the root directory.

4. Click **Deploy / Save and Deploy**. The first build takes 1–2 minutes.
5. When asked for a `*.workers.dev` subdomain (first project only), pick the name you want — this site is
   live at <https://dev-portfolio.devnandhan4321.workers.dev>.

Every push to `main` rebuilds and redeploys automatically. Rollback is one click under **Deployments**.

> Prefer the shorter `devnandhan.pages.dev`? Go back to **Workers & Pages → Create**, open the **Pages** tab
> (not Workers), and connect the same repo with: root directory `frontend`, build command `npm run build`,
> output directory `dist`. The `wrangler.jsonc` file is ignored by Pages. Both paths give the same free
> static hosting; the Workers flow above is Cloudflare's current default for new Git projects.

## 3. Build locally (optional check)

```powershell
cd frontend
npm.cmd install
npm.cmd run build     # writes dist/
npm.cmd run preview   # serves dist/ at http://localhost:4173
```

On Windows PowerShell, `npm` may be blocked by execution policy (`npm.ps1 cannot be loaded`); use `npm.cmd`.
The same applies to `npx.cmd`.

## 4. Choose your link

| Option | Example | Cost |
|---|---|---|
| Workers subdomain | `dev-portfolio.devnandhan4321.workers.dev` (live now) | Free |
| Pages subdomain (Pages tab) | `devnandhan.pages.dev` | Free |
| Free developer domain | `devnandhan.is-a.dev` | Free — [apply with a GitHub PR](https://github.com/is-a-dev/register) |
| Your own domain | `devnandhan.com` | ~₹800–1000 / year (`.dev`, `.me`, `.in` similar) |

`dev.portfolio` is not possible — `.portfolio` is not a real domain ending.

**Custom domain:** in your project go to **Settings → Domains & Routes → Add → Custom domain** and enter
the hostname. If you bought the domain elsewhere, create the CNAME record Cloudflare shows you at your
registrar. HTTPS certificates are issued automatically and renew themselves.

For `is-a.dev`, propose a `devnandhan.json` with `"record": { "CNAME": "<your-project-hostname>" }` via a
pull request at `github.com/is-a-dev/register`, then add `devnandhan.is-a.dev` as a custom domain.

## 5. Publishing updates

- **With GitHub (recommended):** `git push` → Cloudflare rebuilds and deploys in about a minute.
- **Content edits:** change `frontend/src/data/content.js` (profile, projects, skills). The static site uses
  this file as its only content source.

## 6. After the first deploy

1. **Social preview (done):** `frontend/index.html` now uses absolute URLs
   (`https://dev-portfolio.devnandhan4321.workers.dev/og-cover.jpg`) for `og:image` and `twitter:image`,
   plus a canonical link, `og:url` and JSON-LD `url`. If you move to a new domain, update those URLs and
   `frontend/public/robots.txt` + `sitemap.xml`.
2. **Check the site on your phone** and run Lighthouse (Chrome DevTools → Lighthouse).
3. **Submit the URL to Google** — [Search Console](https://search.google.com/search-console) → URL
   inspection → Request indexing.
4. **Delete `backend/db.sqlite3`** before archiving/sharing the project: it holds a local superuser and
   test messages. It is already git-ignored.

## What runs where

| Piece | Status |
|---|---|
| React UI, GSAP, images, fonts | Static files on Cloudflare's global network (free) |
| Content (profile, projects, skills) | `frontend/src/data/content.js` — edit here, then push |
| Contact form | `mailto:` draft, opens the visitor's mail app — no server, no spam |
| Django API (`backend/`) | Not deployed. Kept for later; the frontend only calls it in `npm run dev` or when `VITE_API_URL` is set at build time |
| `wrangler.jsonc` (repo root) | Tells `wrangler deploy` to publish only `frontend/dist` as static assets |

If you later want messages delivered silently without opening a mail app, a free form service
(Web3Forms, Formspree) needs only a small change in `src/components/Contact.jsx` — no backend hosting.

## Troubleshooting

| Symptom | Fix |
|---|---|
| Build fails: `npm: command not found` or `vite: not found` | Build command must be `npm run build` run from the repo root (the root `package.json` installs and builds `frontend/`). |
| Build fails: `ENOENT … /repo/package.json` | The repo root `package.json` is missing from the commit; push the latest `main`. |
| Build fails: `Missing entry-point` / `wrangler` config error | `wrangler.jsonc` is missing from the repo root, or the deploy command is not `npx --yes wrangler@4 deploy`. |
| Deployed to a different name than the dashboard project | `name` in `wrangler.jsonc` must equal the project name (`dev-portfolio`). |
| Blank page, 404 on assets | Build output is in `frontend/dist`, not `dist`, because the build runs inside `frontend/`. Check that the deploy log says "Read … files from the assets directory …/frontend/dist". |
| Old version still showing | Hard refresh (`Ctrl+Shift+R`). |
