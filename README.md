# Tools Hub

A free, privacy-first collection of browser-based utilities built on **The Workbench** design system. Every tool runs 100% locally in your browser with zero backend, zero uploads, and zero tracking.

## Setup

Requires **Node.js 22.22+** (see `.nvmrc`).

```bash
npm install
npm run dev
```

## Scripts

- `npm run dev` — Start local development server.
- `npm run validate` — Validate `src/registry/tools.js` and verify every tool component exists.
- `npm run lint` — Run ESLint across the repository.
- `npm test` — Run unit and component tests with Vitest.
- `npm run test:e2e` — Run Playwright end-to-end and axe accessibility tests against the built static output.
- `npm run build` — Validate registry, run `react-router build` (pre-rendering all public routes), and generate `sitemap.xml`, `robots.txt`, and `404.html`.
- `npm run preview` — Serve `build/client` locally on `http://127.0.0.1:4173` with real `404` status codes for unknown routes.

## Structure

```text
src/
  site.config.js        # Brand name, tagline, base URL, contact email, repo URL
  root.jsx              # HTML shell, theme init script, error boundary
  routes.js             # React Router 8 route table
  routes/               # home, tools, category, tool, about, privacy, contact, not-found
  registry/             # categories, tools metadata, icons, lazy loaders, validator
  components/           # layout, navigation, search palette, cards, common, tool-ui
  tools/<category>/<id>/# isolated tool modules (index.jsx, logic.js, logic.test.js)
  hooks/ utils/ styles/
scripts/                # validate-tools.js, generate-seo.js, preview-static.js
tests/e2e/              # Playwright + axe-core end-to-end suite
```

## Environment Variables & Contact Email

- `VITE_SITE_URL` — Public base URL used for canonical links, Open Graph tags, `sitemap.xml`, and `robots.txt` (defaults to `http://localhost:5173` in local dev; production Vercel builds require a public URL).
- **Contact Email**: Set `contactEmail` in `src/site.config.js` to display a `mailto:` link on `/contact`. When empty, the email link is hidden.

## Deployment (GitHub to Vercel)

1. Push this repository to GitHub.
2. Import the project in Vercel.
3. Configure:
   - **Build Command**: `npm run build`
   - **Output Directory**: `build/client`
   - **Environment Variable**: `VITE_SITE_URL=https://your-domain.com`
4. Connect your custom domain in Vercel Project Settings. `vercel.json` serves pre-rendered routes with `cleanUrls: true`, strict security headers, and `404.html` without catch-all SPA rewrites.

## Privacy Principles

- All calculations, text processing, QR generation, JSON parsing, and image compression execute client-side.
- Only UI preferences (`th:v1:theme`, `th:v1:favorites`, `th:v1:recent`, `th:v1:pomodoro`) are saved in `localStorage`.
- No analytics, trackers, ads, or third-party runtime CDN requests.
