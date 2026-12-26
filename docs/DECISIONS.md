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
