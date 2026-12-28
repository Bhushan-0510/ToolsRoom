# ToolsRoom Design System (`DESIGN.md`)

ToolsRoom is an art-directed, local-first utility workbench built on **Alabaster Studio & Deep Spruce** (Light) and **Obsidian Atelier & Phosphor Seafoam** (Dark) color architecture, editorial typography, atmospheric liquid photography, and coordinated GSAP + Lenis + Motion choreography.

---

## 1. Brand Color Palette

### Light Theme — Warm Ivory & Deep Spruce (`:root`)
| Token | CSS Variable | Hex / RGBA | Role |
| --- | --- | --- | --- |
| Paper | `--th-paper` | `#F6F4EE` | Primary warm ivory page canvas |
| Surface | `--th-white` | `#FBFAF6` | Main content cards, panels, active navbar pill |
| Paper Muted | `--th-paper-muted` | `#EFECE4` | Secondary sections, subtle surfaces, preview insets, nav tray |
| Ink | `--th-ink` | `#252722` | Primary warm charcoal text (`#121514` on Coral `#D9623B` cards for ≥ 4.5:1 AA) |
| Muted Ink | `--th-muted` | `#62665E` | Secondary descriptions & labels (5.33:1 on `#F6F4EE`, 4.97:1 on `#EFECE4`) |
| Subtle Ink | `--th-subtle` | `#666A62` | Metadata & placeholders (5.02:1 on `#F6F4EE`) |
| Hairline | `--th-line` | `#E3DED3` | Warm borders and dividers |
| Strong Line | `--th-line-strong` | `#CCC5B6` | Interactive controls, inputs, and card hover rings |
| Deep Spruce (Primary) | `--th-spruce` | `#0E6251` | Primary brand actions, focus rings, developer workshop (`02`), italic accent |
| Accent Soft | `--th-accent-soft` | `#E6F0EC` | Selection tints, badge surfaces, inspector privacy card |
| Copper | `--th-copper` | `#C85A32` | Secondary warm highlight, water-wave trailing ripple |
| Coral (Mineral Clay) | `--color-coral` | `#D9623B` | Calculators workshop (`01 · CALCULATE`) |
| Butter (Ochre Brass) | `--color-butter` | `#DFB33E` | Text workshop (`03 · CREATE`), highlights, favorites |
| Mint (Mineral Sage) | `--color-mint` | `#7DB89E` | Everyday workshop (`04 · EVERYDAY`), focus chips |
| Success | `--th-success` | `#157A3D` | Valid states, saved confirmations (WCAG AA ≥ 4.5:1) |
| Warning | `--th-warning` | `#8A5A00` | Caution notices |
| Error | `--th-error` | `#B92B1D` | Validation errors |

### Dark Theme — Obsidian Atelier & Phosphor Seafoam (`[data-theme="dark"]`)
| Token | CSS Variable | Hex / RGBA | Role |
| --- | --- | --- | --- |
| Paper | `--th-paper` | `#0A0E0D` | Deep forest-obsidian canvas |
| Paper Muted | `--th-paper-muted` | `#141B19` | Raised insets, secondary surfaces |
| Surface | `--th-white` | `#101614` | Elevated dark spruce panels and cards |
| Ink | `--th-ink` | `#F1EFEA` | Warm bone primary text |
| Muted Ink | `--th-muted` | `#A3AAA6` | Secondary text |
| Subtle Ink | `--th-subtle` | `#8F9792` | Tertiary labels |
| Hairline | `--th-line` | `rgba(241, 239, 234, 0.10)` | Subtle dark dividers |
| Strong Line | `--th-line-strong` | `rgba(241, 239, 234, 0.24)` | Interactive outlines |
| Phosphor Seafoam (Primary) | `--th-spruce` | `#3ED6A4` | High-contrast dark accent & primary CTAs (≥ 10:1 with `#0A0E0D` text) |
| Accent Soft | `--th-accent-soft` | `#142B24` | Tinted dark active state |
| Copper | `--th-copper` | `#E87A52` | Warm secondary accent |
| Success | `--th-success` | `#6BC497` | Valid states |
| Warning | `--th-warning` | `#DFB33E` | Caution states |
| Error | `--th-error` | `#FF8A7A` | Validation errors |

> **Tailwind v4 Dark Mode Rule**: `src/styles/app.css` declares `@custom-variant dark (&:where([data-theme="dark"], [data-theme="dark"] *));` so every `dark:*` utility aligns strictly with the `[data-theme="dark"]` attribute toggled by the user.

---

## 2. Typography & Surfaces

- **Display (`--font-display`)**: `Space Grotesk` (`500`, `700`) — tight tracking (`-0.02em` to `-0.03em`) for hero mastheads, workshop monoliths, and card titles.
- **Interface & Body (`--font-sans`)**: `DM Sans` (`400`, `500`, `700`) — `16px` base, `1.55` line-height.
- **Editorial Accent (`--font-serif-italic`)**: `Instrument Serif` (`400 italic`) — expressive editorial contrast (`Big time`, `“Hello, world!”`, `Aa`, `things`).
- **Monospace (`--font-mono`)**: `JetBrains Mono` (`400`, `500`, `600`) with `font-variant-numeric: tabular-nums` for numbers, timers, JSON previews, station indices (`01`–`04`), and keycaps (`Ctrl+K`, `/`).
- **Shadows & Elevation**: Multi-layered ambient shadows (`--th-shadow-card` and `--th-shadow-hover` in Light mode; top hairline highlight + deep floor shadow in Dark mode). Arbitrary vertical/top strip borders on cards and tool headers were removed.

---

## 3. Hero Media, Attribution & Central Site Config

- **Local Asset**: `/media/hero-mineral-wave.webp` (`1280×800`, `72.8 KB`, with `hero-mineral-wave.jpg` `134 KB` fallback) layered behind a theme-aware atmospheric scrim (`#F6F4EE/78` light, `#0A0E0D/76` dark) and bottom edge dissolve, paired on desktop with a pointer-reactive 2D Canvas `FlowingWaves` overlay (DPR capped at `1.5`, static initial frame with 720ms deferred animation loop; hidden on mobile and static under `prefers-reduced-motion`).
- **Source & License**: Photo `PO8Woh4YBD8` (`https://unsplash.com/photos/PO8Woh4YBD8`) by **Bia W. A.** on Unsplash (free Unsplash License, self-hosted locally to comply with strict CSP `img-src 'self'`).
- **Creator & WhatsApp Config (`src/site.config.js`)**: Centralizes `creatorName` (`"Bhushan Galgunde"`), `creatorUrl` (`"https://bhushan-portfolio-webdev.vercel.app/"`), and `whatsappNumber` (`"918956422281"`), consumed by [SiteFooter.jsx](src/components/layout/SiteFooter.jsx), [about.jsx](src/routes/about.jsx), and [SuggestionBanner.jsx](src/components/home/SuggestionBanner.jsx) via [whatsapp.js](src/utils/whatsapp.js).

---

## 4. Motion, Performance & Accessibility Principles

- **Zero-Hydration-Wait CSS Hero Entrance (`app.css`, `HeroWorkbench.jsx`)**: Above-the-fold hero headings, command dock, and showcase cards animate immediately on first paint via compositor-only `@keyframes th-hero-enter` (`translate3d` + `opacity`, `animation-fill-mode: backwards`) without waiting on React hydration or mutating GSAP transforms afterward.
- **Sticky Track Parallax (`HeroWorkbench.jsx`)**: Desktop (`>= 1024px`) uses CSS `lg:sticky lg:top-0` inside a pre-sized `heroTrackRef` (`lg:min-h-[190svh]`) paired with `ScrollTrigger` (`scrub: 0.8`), avoiding `.pin-spacer` DOM reparenting and synchronous initial-load reflows while preserving all 11 parallax depth speeds (`scale: 1 → 1.24`, `yPercent: -15`, waves, masthead, showcase cards, and chips).
- **Deferred Below-the-Fold Triggers (`useDeferredGSAP.js`)**: Below-the-fold ScrollTriggers (`Featured`, `CategoryStations`, `SuggestionBanner`, `SiteFooter`) register imperatively via `IntersectionObserver` without extra React re-renders (`rootMargin` tuned per section) and refresh cleanly once mounted.
- **Lenis + GSAP Sync (`useSmoothScroll.js`)**: Single unified `gsap.ticker` loop (`autoRaf: false`, `lagSmoothing(0)`), deferred dynamically until first `wheel`/`touchstart` or `1400ms` idle.
- **Motion Navigation & UI (`SiteHeader.jsx`, `PageShell.jsx`)**:
  - Persistent `header-nav-pill` spring glide (`stiffness: 175, damping: 23, mass: 1.0`, ~560ms) across `Home`, `Explore Tools`, categories, and `About` (including nested `/tools/:id` highlighting `Explore Tools`).
  - Deliberate coordinated `AnimatePresence mode="wait"` route transition (`260ms` exit + `520ms` direction-aware entrance).
- **Organic Water-Wave Theme Transition (`useTheme.js`)**: View Transitions API driving `28` keyframes of a `48`-vertex undulating sinusoidal `polygon(...)` clip-path + two pure-CSS GPU concentric ripple rings originating from `[data-theme-toggle]`'s live `getBoundingClientRect()` center over `1450ms` in both `light → dark` and `dark → light`.
- **Reduced Motion**: Respects `prefers-reduced-motion` across CSS keyframes, `gsap.matchMedia()`, `<MotionConfig reducedMotion="user">`, `FlowingWaves`, Lenis, and `useTheme`.
