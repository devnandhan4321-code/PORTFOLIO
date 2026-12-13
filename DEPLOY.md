# Publish for free — GitHub + Cloudflare Pages

The React build is fully static: no server is required to view the site. The contact form opens the
visitor's email app with a pre-filled message, so there is nothing to pay for and nothing that can go down.

Total cost: **₹0**. Total time: about 15 minutes, all of it in the browser.

---

## 1. Put the code on GitHub

The repo is already initialised and committed locally (branch `main`). Create an empty repo on GitHub —
name it `portfolio` — then push:

```powershell
cd portfolio-refined
git remote add origin https://github.com/<your-username>/portfolio.git
git push -u origin main
```

If Git asks for a password, use a **personal access token** (GitHub → Settings → Developer settings →
Personal access tokens → Fine-grained tokens → Contents: Read and write), not your account password.

## 2. Connect Cloudflare Pages

1. Sign up at <https://dash.cloudflare.com/sign-up> (free, no card).
2. **Workers & Pages → Create → Pages → Connect to Git**, authorise GitHub, pick the `portfolio` repo.
3. Set the build options exactly like this:

   | Field | Value |
   |---|---|
   | Production branch | `main` |
   | Framework preset | `Vite` |
   | Root directory | `frontend` |
   | Build command | `npm run build` |
   | Build output directory | `dist` |
   | Environment variables | none |

   > Root directory matters: the repo root also contains `backend/`, and the app lives in `frontend/`.

4. **Save and Deploy**. First build takes ~1 minute. You get
   `https://<project-name>.pages.dev` — for example `https://devnandhan.pages.dev`.

Rename the project (Settings → General → Project name) to get the exact subdomain you want, as long as it
is not already taken.

## 3. Choose your link

| Option | Example | Cost |
|---|---|---|
| Pages subdomain | `devnandhan.pages.dev` | Free |
| Free developer domain | `devnandhan.is-a.dev` | Free — [apply with a GitHub PR](https://github.com/is-a-dev/register) |
| Your own domain | `devnandhan.com` | ~₹800–1000 / year (`.dev`, `.me`, `.in` similar) |

`dev.portfolio` is not possible — `.portfolio` is not a real domain ending. Free form `sub.domain.com` only
works on a domain you own.

**Custom domain steps** (Cloudflare Pages → your project → **Custom domains → Set up a domain**):

- Domain bought elsewhere: add the CNAME record Cloudflare shows you at your registrar.
- Domain bought through Cloudflare: it is added automatically.
- `is-a.dev`: put `devnandhan.pages.dev` in the `record` field of your `devnandhan.json` and let their bot
  verify — Cloudflare then accepts `devnandhan.is-a.dev` as a custom domain.

HTTPS certificates are issued automatically and renew themselves. Nothing to configure.

## 4. Publishing updates

- **With GitHub (recommended):** `git push` → Cloudflare rebuilds and deploys in about a minute. Every
  commit keeps a rollback point (**Deployments → … → Rollback**).
- **Without GitHub:** `npm run build` in `frontend/`, then drag the `frontend/dist` folder onto
  **Deployments → Create deployment → Upload assets**.

Local build check:

```powershell
cd frontend
npm run build     # writes dist/
npm run preview   # serves dist/ at http://localhost:4173
```

## 5. After the first deploy

1. **Set the real URL in the social preview.** `frontend/index.html` uses relative paths for `og:image` and
   `twitter:image`; some crawlers ignore those. Change both to `https://<your-domain>/og-cover.jpg`.
2. **Check the site on your phone** and run Lighthouse (Chrome DevTools → Lighthouse).
3. **Submit the URL to Google** — [Search Console](https://search.google.com/search-console) → URL
   inspection → Request indexing.
4. **Delete `backend/db.sqlite3`** from your machine before archiving/sharing the project: it holds a local
   superuser and test messages. It is already git-ignored.

## What runs where

| Piece | Status |
|---|---|
| React UI, GSAP, images, fonts | Static files on Cloudflare's CDN (free, global) |
| Content (profile, projects, skills) | `frontend/src/data/content.js` — edit here, then push |
| Contact form | `mailto:` draft, opens the visitor's mail app — no server, no spam |
| Django API (`backend/`) | Not deployed. Kept for later; the frontend only calls it in `npm run dev` or when `VITE_API_URL` is set at build time |

If you later want messages delivered silently without opening a mail app, a free form service
(Web3Forms, Formspree) needs only a small change in `src/components/Contact.jsx` — no backend hosting.

## Troubleshooting

| Symptom | Fix |
|---|---|
| Build fails: `vite: not found` | Root directory is not `frontend`, or `npm install` was skipped — Cloudflare runs it automatically from `package.json`. |
| Blank page, 404 on assets | Build output directory must be `dist`, not `frontend/dist`. |
| Fonts/icons missing | Ad-blockers sometimes block Google Fonts; the page falls back to system fonts by design. |
| Old version still showing | Hard refresh (`Ctrl+Shift+R`) — `index.html` is not cached, but the browser may keep the old tab. |
