# ToolsRoom — Visual Overhaul, Bug Fixes & Motion Audit

**Branch:** `creative-motion-redesign`  
**Target Server:** `http://localhost:5173/` (`D:\GitHub\ToolsRoom`)  
**Verification Date:** 2026-12-28

---

## 1. Targeted Fixes Completed (Post-Redesign Refinement)

### A. Reproduced & Fixed Horizontal Left-Shift During Pinned Scroll
- **Reproduced Symptom:** Navigating between routes (`/` → `/tools` → `/`) and scrolling slowly down in headed Windows Chromium (`1440×900`, `clientWidth: 1425px`) shifted the pinned hero `<section>` to `left: -25.31px` (`width: 1404px`, `right: 1378.69px`) from `y = 126` until `y = 1027` (`pin: true` range), leaving an exposed `~46px` right-hand gap beside the scrollbar that snapped back on unpin.
- **Root Cause:** `PageShell.jsx` applied `initial: { x: dir * 36, scale: 0.985 }` on `<m.div>` wrapping `<Outlet>` while `HeroWorkbench` mounted and initialized GSAP `ScrollTrigger({ pin: true })` (and `PageShell`'s old `260ms` refresh timer ran mid-`540ms`-transition). Because `<m.div>` still had `transform: translateX(-25px) scale(0.985)`, `heroRef.getBoundingClientRect()` measured `width: 1404px` and `left: -25.31px`, and GSAP locked those stale coordinates into the fixed pin. Additionally, `html` lacked `scrollbar-gutter: stable`, shifting `clientWidth` by `15px` between short routes (`/about`) and scrollable routes (`/`).
- **Exact Fixes:**
  1. [src/styles/app.css](../../src/styles/app.css): Added `scrollbar-gutter: stable` on `html` (`clientWidth` stays `1425px` consistently on both `/about` and `/`).
  2. [src/components/layout/PageShell.jsx](../../src/components/layout/PageShell.jsx): Removed width-shrinking `scale` from route transitions (`w-full`, keeping smooth horizontal slide `x: ±28px` + opacity across `260ms` exit / `520ms` enter), dispatched `"th:route-settled"` + `refreshScrollEngine()` inside `<m.div onAnimationComplete>`, and moved fallback timer to `620ms`.
  3. [src/components/home/HeroWorkbench.jsx](../../src/components/home/HeroWorkbench.jsx): Armed the desktop `pin: true` `ScrollTrigger` synchronously on full load (when `m.div` transform is `"none"`), and deferred pin creation until `"th:route-settled"` when mounted mid-transition. Verified post-fix across slow scroll down/up, fast scroll down/up, `1536×864 (dpr: 1.25)`, and `/` → `/tools` → `/`: **`[]` zero anomalies** (`left: 0`, `width: 1425px`).

### B. Softened Warm Ivory Light Theme (`#F6F4EE` / `#FBFAF6` / `#EFECE4`)
- **Problem:** `#FAF8F4` on `#EFECE6` with bright surfaces created harsh contrast on large cards and panels.
- **Fixes Applied (Light theme `:root` only; Dark theme preserved):**
  - Main canvas (`--th-paper`): `#F6F4EE`
  - Main cards & active surfaces (`--th-white`): `#FBFAF6`
  - Secondary sections, nav rail, preview insets & category workshop section band (`--th-paper-muted`): `#EFECE4`
  - Borders & dividers (`--th-line` / `--th-line-strong`): `#E3DED3` / `#CCC5B6`
  - Warm primary ink (`--th-ink`): `#252722` (13.72:1 on `#F6F4EE`, 14.44:1 on `#FBFAF6`, 12.78:1 on `#EFECE4`; Mineral Clay `#D9623B` cards retain `#121514` ink for ≥ 4.5:1 WCAG AA)
  - Secondary ink (`--th-muted`): `#62665E` (5.33:1 on `#F6F4EE`, 4.97:1 on `#EFECE4`)
  - Softened hero scrim (`#F6F4EE/76`), replaced harsh `bg-white` surfaces across hero/cards/categories with `#FBFAF6`, and added stronger input framing (`border-line-strong`).

### C. Fixed Navbar Active Indicator Gliding Between Items (`domMax` + `LayoutGroup`)
- **Root Cause:** `src/root.jsx` imported `domAnimation` instead of `domMax` inside `<LazyMotion>`. In Motion (`framer-motion`), `domAnimation` omits the `layout` / `layoutId` projection engine (`features-max.mjs` adds `drag` and `layout`), so all `layoutId` pills (`header-nav-pill`, segmented controls, workshop tabs, directory sidebar, category pills) jumped instantaneously instead of gliding.
- **Fixes Applied:**
  1. [src/root.jsx](../../src/root.jsx): Switched `<LazyMotion features={domMax}>`.
  2. [src/components/layout/SiteHeader.jsx](../../src/components/layout/SiteHeader.jsx): Wrapped `<nav aria-label="Primary">` in `<LayoutGroup id="primary-nav">` inside a warm `#EFECE4/75` pill track, preserving native `NavLink` `aria-current="page"`, active nesting (`/tools/gst-calculator` → `Explore Tools`), and tuned `header-nav-pill` spring (`stiffness: 175, damping: 23, mass: 1.0`, ~560ms smooth travel with natural settle).
- **Measured Browser Glide (`localhost:5173`):**
  - `Home → Explore Tools`: `x: 339 (w: 64) → x: 369 (w: 88) → x: 405 (w: 115)`
  - `Explore Tools → Developer`: `x: 405 (w: 115) → x: 424 → x: 570 → x: 633 → x: 639 (w: 108)`
  - `Developer → Home`: `x: 639 (w: 108) → x: 610 (w: 104) → x: 481 (w: 85) → x: 372 (w: 69) → x: 338 → 339 (w: 64)`
  - Direct URL, browser Back/Forward (`history.back()`, `history.forward()`), and reload sync confirmed accurate `aria-current="page"` state.

---

## 2. Hero Media, Color Palette & Motion Verification Summary

- **Hero Media Attribution:** `/media/hero-mineral-wave.jpg` (`1920×1920`, `547 KB`) sourced from Unsplash ([`PO8Woh4YBD8`](https://unsplash.com/photos/PO8Woh4YBD8) by **Bia W. A.**, Unsplash License), paired with pointer-reactive 2D Canvas `FlowingWaves` on desktop (`>= 768px`) and static image fallback on mobile/`prefers-reduced-motion`.
- **Dark Theme Preserved:** `[data-theme="dark"]` (`#0A0E0D` canvas, `#101614` surface, `#3ED6A4` Phosphor Seafoam accent, `#E87A52` Copper) + 1450ms sinusoidal polygon View Transitions water-wave reveal originating from `[data-theme-toggle]` (`1271, 32`).

| # | Check / Route / Viewport | Status | Live `localhost:5173` Observation |
| --- | --- | --- | --- |
| 1 | Horizontal shift & black strip repro (`/` after `/`→`/tools`→`/`) | **PASS** | Before: `hrL: -25.31px, hrW: 1404px` on `y=126..1027`. After: `[]` zero anomalies (`0..1425px`). |
| 2 | Slow & fast scroll down/up on `/` | **PASS** | `slowDownAnomalies: []`, `slowUpAnomalies: []`, `fastDownAnomalies: []`, `fastUpAnomalies: []`. |
| 3 | Pinned hero & overlapping footer parallax | **PASS** | Multi-layer hero pin + `#0D1614` footer overlap verified cleanly in screenshots. |
| 4 | Softened warm light theme (`#F6F4EE` / `#FBFAF6` / `#EFECE4`) | **PASS** | Applied consistently across `/`, `/tools`, `/category/*`, `/tools/*`, search, & menus. |
| 5 | Dark theme & 1450ms water-wave switch (both directions) | **PASS** | Light → Dark and Dark → Light ripple origins matched `[data-theme-toggle]` (`1271, 32`). |
| 6 | Gliding navbar indicator + Back/Forward + direct nested route | **PASS** | Continuous `x` & `width` glide (~560ms); `aria-current="page"` preserved everywhere. |
| 7 | Desktop (`1440×900`, `1536×864 dpr=1.25`), Tablet (`768×1024`), Mobile (`390×844`) | **PASS** | Zero console errors, zero page errors, zero horizontal overflow across all viewports. |

---

## 3. Verification Screenshots (`docs/screenshots/`)

- **Before (Shift Repro & Previous Bright Light Theme):**
  - [Reproduced Pinned Left-Shift Gap on Right (`after nav / -> /tools -> /`)](screenshots/repro-1440x900_after_nav_______tools_____.png)
  - [Before Softening Light Theme](screenshots/before-light-top.png)
- **After (Fixes Applied on `localhost:5173`):**
  - [After Light Theme Hero (`1440×900`)](screenshots/after-light-top.png)
  - [After Nav Return Pinned Scroll — Zero Shift (`1440×900`)](screenshots/after-nav-pinned-scroll.png)
  - [After Scrolled Sections (`1440×900`)](screenshots/after-scroll-sections.png)
  - [After Overlapping Footer (`1440×900`)](screenshots/after-footer.png)
  - [After Explore Tools (`1440×900`)](screenshots/after-light-tools.png)
  - [After GST Calculator Tool (`1440×900`)](screenshots/after-light-tool-gst.png)
  - [After Dark Theme Preserved (`1440×900`)](screenshots/after-dark-top.png)
  - [After Tablet (`768×1024`)](screenshots/after-tablet.png)
  - [After Mobile (`390×844`)](screenshots/after-mobile.png)

---

## 4. Test & Build Results (After Final Edit)

- `npm run lint`: **Passed** (`eslint .`, 0 errors)
- `npm test`: **Passed** (`15` test files, `57` tests passed via Vitest, including `whatsapp.test.js`)
- `npm run build`: **Passed** (`validate-tools` 10/10 active, 20 prerendered HTML routes + `__spa-fallback.html`, `sitemap.xml` 19 URLs, `robots.txt`, `404.html`; `generate-seo` warns `VITE_SITE_URL` is `http://localhost:5173` locally)
- `npm run test:e2e`: **Passed** (`12/12` Playwright E2E + full axe-core WCAG AA/AAA accessibility scans on `chromium-desktop` and `chromium-mobile`)

---

## 5. Creator Attribution & Homepage WhatsApp Suggestion Feature

- **Central Configuration:** [src/site.config.js](../src/site.config.js) (`creatorName: "Bhushan Galgunde"`, `creatorUrl: "https://bhushan-portfolio-webdev.vercel.app/"`, `whatsappNumber: "918956422281"`) + [src/utils/whatsapp.js](../src/utils/whatsapp.js) (`buildWhatsAppUrl`, `WHATSAPP_MESSAGES`).
- **Footer & About Creator Signature:** `"Designed & Built by Bhushan Galgunde"` in [SiteFooter.jsx](../src/components/layout/SiteFooter.jsx) and `"Independently crafted by Bhushan Galgunde"` in [about.jsx](../src/routes/about.jsx), styled with `.th-creator-link` (`text-decoration: none`, zero vertical shift `activeDeltaY: 0` on click, smooth horizontal expansion pushing following text right without overlapping `"by"` on hover).
- **Homepage `"Something Missing?"` Section:** [SuggestionBanner.jsx](../src/components/home/SuggestionBanner.jsx) above the footer with **"Suggest a Tool"** (`wa.me/918956422281`) and **"Share Feedback"** (`wa.me/918956422281`) CTAs, multi-speed parallax cards, and scroll-reveal headline with `end: "bottom 10%"` + viewport entry guard.

---

## 6. Initial-Load Stutter Diagnosis & Optimization

### Root Causes Identified (Chrome DevTools Tracing + `rAF` + `PerformanceObserver`)
1. **Synchronous GSAP Pin DOM Reparenting (`HeroWorkbench.jsx`)**: Arming `ScrollTrigger({ pin: true })` during initial load wrapped `#hero` in `<div class="pin-spacer">`, detaching `<canvas>` and forcing a **`66.5–307.9ms` Layout** + **`60.6ms` GSAP/ScrollTrigger** hitch 1–1.6s after FCP.
2. **Premature Below-the-Fold ScrollTrigger + `useNearViewport` Re-render Cascade (`home.jsx`)**: `useNearViewport` triggered React `setState(true)` right after hydration while `sectionsRef` (`rootMargin: "220px"`) fired immediately on mount (`17.7–31.8ms` JS + `39ms UpdateLayoutTree`).
3. **Oversized Hero Image & Fullscreen Backdrop-Blur Over Canvas**: `hero-mineral-wave.jpg` (`1920×1920`, `547 KB`) drove `118–178ms Decode Image`; fullscreen `backdrop-blur-[1px]`, dock `backdrop-blur-md`, header `backdrop-blur-md`, and `blur-3xl` over `<FlowingWaves>` `<canvas>` drove `2704–2896ms GPUTask`.
4. **Simultaneous Startup Contention & Webfont CLS**: `Lenis` (`autoRaf: false`), `FlowingWaves` `rAF`, `ToolCard` eager `matchMedia` (`×7`), `PageShell`'s redundant initial `ScrollTrigger.refresh()`, and missing fallback font metrics caused `0.0374` mobile CLS and competing main-thread tasks during the first 2 seconds.

### Key Optimizations Implemented
- [src/styles/app.css](../src/styles/app.css): Added font-metric-matched `"Space Grotesk Fallback"` & `"DM Sans Fallback"` `@font-face` rules, plus compositor-only `@keyframes th-hero-enter` (`animation-fill-mode: backwards`) so Hero animates from FCP without waiting for React hydration or mutating GSAP transforms afterward.
- [src/components/home/HeroWorkbench.jsx](../src/components/home/HeroWorkbench.jsx): Replaced dynamic `pin: true` with static `heroTrackRef` (`lg:min-h-[190svh]`) + `lg:sticky lg:top-0` (`scrub: 0.8`), lazy `quickTo` 3D tilt on first `pointermove`, `1280×800` WebP backdrop (`72.8 KB`), and removed blur filters over the hero wave canvas.
- [src/hooks/useDeferredGSAP.js](../src/hooks/useDeferredGSAP.js), [src/routes/home.jsx](../src/routes/home.jsx), [SuggestionBanner.jsx](../src/components/home/SuggestionBanner.jsx), [SiteFooter.jsx](../src/components/layout/SiteFooter.jsx): Replaced `useNearViewport` React state re-renders with zero-re-render `IntersectionObserver` + `gsap.context()`, tightening `sectionsRef` `rootMargin` to `"80px 0px"`.
- [src/hooks/useSmoothScroll.js](../src/hooks/useSmoothScroll.js), [PageShell.jsx](../src/components/layout/PageShell.jsx), [FlowingWaves.jsx](../src/components/common/FlowingWaves.jsx), [ToolCard.jsx](../src/components/cards/ToolCard.jsx), [SiteHeader.jsx](../src/components/layout/SiteHeader.jsx): Deferred `Lenis` import to `1400ms` / first scroll intent, skipped initial-mount `refreshScrollEngine()`, capped wave canvas DPR at `1.5` (static frame + `720ms` rAF start), lazy-bound `ToolCard` tilt on `pointermove`, and removed `backdrop-blur-md` over canvas.

### Before vs. After Measured Performance (`1440×900` Desktop & `390×844` Mobile)

| Scenario | Before (Baseline) | After Optimization |
| --- | --- | --- |
| `dev-cold-1-desktop` (`localhost:5173`) | `loadEventEnd: 2504ms`, 7 long tasks (up to `366ms`), `Decode Image: 118.3ms`, `GPUTask: 2896.6ms` | `loadEventEnd: 969ms` (**2.6x faster**), 5 long tasks (ended earlier), `Decode Image: 29.5ms`, `GPUTask: 2042.8ms`, `CLS: 0` |
| `dev-warm-desktop` (`localhost:5173`) | 6 long tasks extending to `1865ms`, 10 frames `>24ms`, `maxFrameMs: 184ms` | 3 long tasks ending at `711ms`, **0 dropped frames after `773ms`**, `maxFrameMs: 133.6ms` |
| `POST FCP` (`localhost:5173`, `fcp → +2.5s`) | 5 long tasks up to `1859ms`, 9 frames `>20ms` (including `67.9ms` spike at `sinceFcp: 1639ms`) | 3 dev hydration tasks ending at `751ms`, **0 frames `>20ms` after `sinceFcp: 702ms`** |
| `dev-cold-mobile` (`390×844`) | `CLS: 0.0374`, `maxFrameMs: 1069.7ms` | **`CLS: 0`** |
| `prod-cold-desktop` (`localhost:4173`) | 4 long tasks (max `616ms`, extending to `2565ms`), `entry.client: 409.6ms`, `e.enable: 66.5ms`, `Decode Image: 178.3ms` | **2 long tasks** (`279ms`, `68ms`; **0 after `466ms`**), `entry.client: 191.2ms`, **`Decode Image: 18.8ms`**, zero GSAP/Layout spikes |
| `prod-cold-mobile` (`localhost:4173`) | Long tasks past `1600ms` (up to `318ms`), `maxMs: 986.2ms` | **2 long tasks** (`102ms`, `94ms`; **0 after `333ms`**), only 3 frames `>24ms` (**0 after `721ms`**), `maxMs: 333.9ms` |

**Updated Screenshots:** [Hero Top](screenshots/desktop-home-top.png) · [Sticky Mid-Scroll](screenshots/desktop-hero-pinned-mid.png) · [Suggestion Section (Light)](screenshots/desktop-suggestion-light.png) · [Creator Footer Hover](screenshots/desktop-footer-creator-hover.png) · [About Creator Hover](screenshots/desktop-about-hover.png) · [Mobile Suggestion](screenshots/mobile-suggestion.png)
