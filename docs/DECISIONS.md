# Architecture & Implementation Decisions

## 1. Initial Stack Verification (2026-12-26)

- **Workspace state**: `d:\GitHub\tools` was empty and not yet a Git repository. Initialized a fresh Git repository and `package.json`.
- **Package versions verified against npm**:
  - `react`: `19.3.1` (satisfies `19.2.7+`)
  - `react-router` / `@react-router/dev`: `8.5.5` (framework mode, `ssr: false`, `prerender`, `appDirectory: "src"`)
  - `vite`: `8.4.6`
  - `tailwindcss` & `@tailwindcss/vite`: `4.3.5`
  - `motion`: `15.0.3` (`LazyMotion`, `m` from `motion/react-m`, `domAnimation`/`domMax`)
  - `uqr`: `0.1.3`
  - `jsonc-parser`: `3.3.1`
- **Dev-only QR decoder**: Added `jsqr` and `pngjs` as `devDependencies` (not shipped in client bundle) solely to satisfy the Section 10 requirement: *"PNG and SVG decode to the exact input (add a test with a dev-only decoder)"*.
- **Fontsource**: Installed `@fontsource/bricolage-grotesque`, `@fontsource/instrument-sans`, and `@fontsource/jetbrains-mono` for self-hosted typography with zero runtime CDN requests.

## 2. CSP & Static Hosting Compromises (2026-12-26)

- **CSP `script-src 'self' 'unsafe-inline'` in `vercel.json`**: React Router 8 framework mode emits inline hydration/manifest scripts in pre-rendered HTML alongside our inline theme-init script in `root.jsx`. Using `'unsafe-inline'` avoids brittle per-route SHA-256 hashes across 20 pre-rendered HTML files while keeping `default-src 'self'`, `connect-src 'self'`, `object-src 'none'`, and `frame-ancestors 'none'` strict.
- **SEO `localhost` guard**: `scripts/generate-seo.js` warns when `VITE_SITE_URL` defaults to `http://localhost:5173` locally, and aborts with a non-zero exit code when `VERCEL_ENV === "production"` or `STRICT_SEO === "1"`.

