# Tools Hub — UI & UX Redesign Plan

## 1. Critique of Current Design (from `docs/before/` screenshots)

1. **Mobile overflow (`home-390.png`)**: At 390px, the Featured Bento and Category Station cards overflow horizontally past the right edge of the viewport.
2. **Plain, repetitive home page (`home-1440.png`, `tools-1440.png`)**:
   - The hero sits on a flat cream background with four low-contrast floating tags that have no interactivity.
   - Every section repeats the same white rounded card with a small icon square, title, 2-line description, all-caps category label, and corner arrow.
   - Tool cards do not visually demonstrate what the tool does without reading the title.
3. **Unclear tool names & missing affordances (`tool-gst-1440.png`)**:
   - Titles like "UUID Generator" or "Case Converter" require effort to parse; they lack plain-language action titles (`Make unique IDs`) and concrete examples (`3f2a…9c1e`).
   - Tool pages lack a **Back** button, a **Try an example** button, and a mobile bottom bar (Home, Search, Favorites).
   - Several result cards use all-caps labels above headings/values.
4. **Weak hover & motion**: Cards only shift 4px up on hover; there is no pointer-reactive tilt, color flood, living mini-demo, or smooth card-to-tool transition.

---

## 2. Design Plan: "Every Tool Is a Living Object"

### Palette & Typography
- **Light tokens**: `bg: #EEF0FF`, `ink: #14123A`, `cobalt: #2B3BF0` (hero & primary buttons with white text), `marigold: #FFB800` (calculators), `pink: #FF5C8A` (text), `mint: #3DDC97` (developer, on `#14123A` ink), `tangerine: #FF7A2F` (everyday). Ink text (`#14123A`) on marigold, pink, mint, and tangerine; WCAG AA contrast verified.
- **Dark tokens**: `bg: #0E0C2B`, `surface: #1B1845`, `text: #F4F3FF`.
- **Fonts (self-hosted `@fontsource`)**: `@fontsource/gabarito` (headings), `@fontsource/figtree` (body), `@fontsource/jetbrains-mono` (code & JSON only).

### Clear Names & Registry Additions
- Keep `name` for SEO; add `action` (large card title) and `example` (concrete sample) to every entry in `src/registry/tools.js`.

### Home Page
1. **Cobalt Hero**: Full `#2B3BF0` field, heading `"What do you want to do?"`, large search box, and 5–6 floating interactive tool objects (receipt, QR tile, photo, timer dial, JSON braces) that drift slowly (6–10s, paused off-screen/hidden tab and under `prefers-reduced-motion`), react slightly to the mouse, show their `action` on hover, and open the tool on click without covering the search box.
2. **Smart Drop & Paste**: Drop an image or paste text/JSON/URL into the hero box to suggest the matching tool (`image` → Compressor, valid JSON → Formatter, URL → QR, long text → Word Counter) and pass the content in memory only (never in URL/storage).
3. **Task Chips**: `"Money and maths"`, `"Writing"`, `"Coding"`, `"Images and QR"`, `"Focus"` — filtering rearranges cards with Motion layout animation.
4. **Living Tool Playground**: Uneven grid where each of the 10 cards plays its own SVG/CSS/Motion mini-demo on hover/focus (and once on-screen on touch): GST receipt slide + count-up, Percentage ring fill, Age calendar flip, Word Counter highlight + count, Case letter flip, JSON unfold, UUID shuffle + lock, QR square assembly, Image shrink + size drop, Pomodoro dial sweep.
5. **Category Stations**: Distinct layouts (paper receipts, large type sheet, dark terminal, tilted sticker board), plus Recently used & Favorites near the top, and a bold footer by task.

### Motion, Hover & Navigation
- **Card hover/focus**: Lift + pointer tilt (max 6°), color flood from pointer position, demo playback, touch press effect.
- **Card → Tool page**: Shared color/icon transition (React Router view transitions / Motion).
- **Navigation & Ergonomics**:
  - Top-left **Back** button on every page except home (returns to previous in-app page or category/home, preserving scroll & search filters) alongside breadcrumbs.
  - Search understands everyday phrases (`"tax"`, `"shrink photo"`, `"count letters"`, `"timer"`, typos) via `Ctrl/Cmd+K` and `/`, highlights matching letters, and shows closest tools when empty.
  - Mobile bottom bar (Home, Search, Favorites) with safe bottom padding so it never covers inputs/buttons.
  - Tool pages: `action` as title, one line of help, **"Try an example"** button, workspace visible without scrolling on laptop, big result, Copy/Download/Reset, 3 related tools.

---

## 3. Files to Touch

- **New dependencies**: `@fontsource/gabarito`, `@fontsource/figtree` (replacing Bricolage Grotesque & Instrument Sans). `motion` remains the sole animation library.
- **Config & Styles**: `package.json`, `src/styles/app.css`, `src/root.jsx`
- **Registry (add fields only)**: `src/registry/tools.js`, `src/registry/validate.js`, `src/registry/validate.test.js`
- **State & Search**: `src/hooks/useSmartPayload.js` (in-memory only for smart drop/paste), `src/hooks/useNavigationHistory.js`, `src/utils/search.js`
- **Components**:
  - `src/components/layout/SiteHeader.jsx`, `SiteFooter.jsx`, `PageShell.jsx`, `MobileBottomBar.jsx`, `BackButton.jsx`
  - `src/components/search/CommandPalette.jsx`
  - `src/components/cards/ToolCard.jsx`, `ToolDemo.jsx` (all 10 living demos), `FeaturedBento.jsx`
  - `src/components/home/HeroWorkbench.jsx`, `CategoryStations.jsx`
  - `src/components/tool-ui/*` (copy tick feedback, error shake, drag-reactive `FileDrop`, count-up `ResultStat`)
- **Routes**: `src/routes/home.jsx`, `tools.jsx`, `category.jsx`, `tool.jsx`, `about.jsx`, `privacy.jsx`, `contact.jsx`, `not-found.jsx`
- **Tool UIs (`index.jsx` only; `logic.js` untouched)**: add `"Try an example"` + in-memory smart payload consumption + action-focused layout across the 10 `src/tools/*/*/index.jsx` files.
- **Tests & Docs**: `tests/e2e/tools-hub.spec.js`, `docs/DECISIONS.md`, `docs/after/` screenshots.
