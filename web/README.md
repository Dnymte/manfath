# Manfath landing page

Static html / css / js — no build step. Designed for `manfath.dev`.

## Run locally

Any static server works:

```sh
cd web
python3 -m http.server 8000
# → open http://localhost:8000
```

## Deploy

Drop `index.html` on any static host:

- **GitHub Pages**: enable Pages on the `Dnymte/manfath` repo, set
  source to `main /web`. Set the custom domain to `manfath.dev`.
- **Cloudflare Pages**: connect the repo, build command empty, output
  directory `web`.
- **Netlify / Vercel**: same — root `web`, no build.

## What's wired

- **Landing page** — `index.html` plus everything under `assets/landing/`
  (styles, scripts, self-hosted fonts, rendered images). No third-party
  requests.
- **Brew install command** — `brew install --cask Dnymte/tap/manfath`.
- **Language switcher** — English / Arabic via `?lang=ar`, persisted in
  `localStorage` under `manfath.lang`. RTL flip is automatic, no reload.
- **Blog** — `blog/` keeps its own styles in `assets/css/`.

## Updating

| What | Where |
|------|-------|
| Version label | `Version 1.1.0` in `index.html` (two places), `softwareVersion` in the JSON-LD, `fact.version` in `assets/landing/i18n.js` |
| Brew command | search for `brew install --cask` in `index.html` |
| English copy | `index.html` (elements carry `data-i="key"`) |
| Arabic copy | `assets/landing/i18n.js`, same keys |
| FAQ | keep the on-page FAQ and the `FAQPage` JSON-LD in `index.html` identical |
