import { useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router";
import { ArrowRight, Search } from "lucide-react";
import { AnimatePresence, m } from "motion/react";
import gsap from "gsap";
import { Flip } from "gsap/Flip";
import { useGSAP } from "@gsap/react";
import { activeTools, categories } from "../registry/index.js";
import { siteConfig } from "../site.config.js";
import { PageShell } from "../components/layout/PageShell.jsx";
import { BackButton } from "../components/layout/BackButton.jsx";
import { ToolCard } from "../components/cards/ToolCard.jsx";
import { SegmentedControl } from "../components/tool-ui/SegmentedControl.jsx";
import { useFavorites } from "../hooks/useFavorites.js";
import { useHydrated } from "../hooks/useHydrated.js";
import { searchTools } from "../utils/search.js";

gsap.registerPlugin(useGSAP, Flip);

export function meta() {
  return [
    { title: `Explore Tools — ${siteConfig.brandName}` },
    {
      name: "description",
      content: `Search and filter all browser-based utilities on ${siteConfig.brandName}.`,
    },
    { tagName: "link", rel: "canonical", href: `${siteConfig.baseUrl}/tools` },
    { property: "og:title", content: `Explore Tools — ${siteConfig.brandName}` },
    { property: "og:type", content: "website" },
  ];
}

const SORT_OPTIONS = [
  { value: "default", label: "Default" },
  { value: "name", label: "A–Z" },
  { value: "newest", label: "Newest" },
];

const VIEW_OPTIONS = [
  { value: "grid", label: "Grid" },
  { value: "list", label: "Compact" },
];

export default function ToolsRoute() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("q") || "";
  const category = searchParams.get("category") || "";
  const favoritesOnly = searchParams.get("favorites") === "1";
  const [sortBy, setSortBy] = useState("default");
  const [viewMode, setViewMode] = useState("grid");
  const [slideDir, setSlideDir] = useState(1);
  const prevTabIndexRef = useRef(0);
  const gridRef = useRef(null);
  const flipStateRef = useRef(null);

  const hydrated = useHydrated();
  const { favorites, isFavorite, toggleFavorite } = useFavorites();

  const tabOrder = useMemo(
    () => ["all", "saved", ...categories.map((c) => c.id)],
    []
  );
  const activeTabKey = favoritesOnly ? "saved" : category || "all";

  const baseList = useMemo(() => {
    if (!favoritesOnly) return activeTools;
    return activeTools.filter((t) => favorites.includes(t.id));
  }, [favoritesOnly, favorites]);

  const results = useMemo(() => {
    const filtered = searchTools(baseList, query, category);
    if (sortBy === "name") {
      return [...filtered].sort((a, b) => a.name.localeCompare(b.name));
    }
    if (sortBy === "newest") {
      return [...filtered].sort((a, b) => b.dateAdded.localeCompare(a.dateAdded));
    }
    return filtered;
  }, [baseList, query, category, sortBy]);

  const captureFlip = () => {
    if (
      typeof window !== "undefined" &&
      !window.matchMedia?.("(prefers-reduced-motion: reduce)").matches &&
      gridRef.current
    ) {
      const items = gridRef.current.querySelectorAll(".th-sort-card");
      if (items.length > 0) {
        flipStateRef.current = Flip.getState(items);
      }
    }
  };

  const handleSortChange = (nextSort) => {
    captureFlip();
    setSortBy(nextSort);
  };

  const handleViewChange = (nextView) => {
    captureFlip();
    setViewMode(nextView);
  };

  useGSAP(
    () => {
      if (!flipStateRef.current) return;
      const state = flipStateRef.current;
      flipStateRef.current = null;

      Flip.from(state, {
        duration: 0.42,
        ease: "power2.out",
        stagger: 0.025,
        absolute: true,
        clearProps: "transform",
      });
    },
    { dependencies: [sortBy, viewMode], scope: gridRef }
  );

  const updateParams = (nextQ, nextCat, nextFav = favoritesOnly) => {
    const nextKey = nextFav ? "saved" : nextCat || "all";
    const nextIndex = tabOrder.indexOf(nextKey);
    if (nextIndex !== -1 && nextIndex !== prevTabIndexRef.current) {
      setSlideDir(nextIndex > prevTabIndexRef.current ? 1 : -1);
      prevTabIndexRef.current = nextIndex;
    }

    const next = new URLSearchParams();
    if (nextQ) next.set("q", nextQ);
    if (nextCat) next.set("category", nextCat);
    if (nextFav) next.set("favorites", "1");
    setSearchParams(next, { replace: true });
  };

  return (
    <PageShell>
      <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6">
        <BackButton fallbackTo="/" fallbackLabel="Back to home" />

        {/* Studio Directory Banner */}
        <div className="studio-shadow mt-5 rounded-[18px] border border-line-strong bg-surface p-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-accent-soft px-3 py-0.5 font-mono text-[11px] font-bold text-primary">
                <span>DIRECTORY</span>
                <span>·</span>
                <span>{activeTools.length} UTILITIES</span>
              </div>
              <h1 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                {favoritesOnly ? "Saved favorites" : "Explore all tools"}
              </h1>
              <p className="mt-1.5 max-w-xl text-sm text-muted sm:text-base">
                Filter by category, search by keyword or task, or sort the workbench. Everything runs locally.
              </p>
            </div>
            <div className="flex items-center gap-3 rounded-[10px] border border-line bg-surface-muted px-4 py-2.5 font-mono text-xs text-ink">
              <span className="h-2 w-2 rounded-full bg-[#157A3D]" aria-hidden="true" />
              <span aria-live="polite">
                Showing <strong>{results.length}</strong> {results.length === 1 ? "tool" : "tools"}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[230px_1fr]">
          {/* Desktop compact category sidebar with gliding active indicator */}
          <aside aria-label="Category filters" className="hidden lg:block">
            <nav className="sticky top-20 space-y-1 rounded-[14px] border border-line bg-surface p-2">
              <button
                type="button"
                onClick={() => updateParams(query, "", false)}
                aria-pressed={!category && !favoritesOnly}
                className={`relative flex min-h-[40px] w-full items-center justify-between rounded-[8px] px-3 text-left text-sm transition-colors ${!category && !favoritesOnly
                  ? "font-semibold text-[#FAF8F4] dark:text-[#0A0E0D]"
                  : "font-medium text-muted hover:bg-surface-muted hover:text-ink"
                  }`}
              >
                {!category && !favoritesOnly && (
                  <m.span
                    layoutId="directory-sidebar-pill"
                    transition={{ type: "spring", stiffness: 260, damping: 28, mass: 0.9 }}
                    aria-hidden="true"
                    className="absolute inset-0 rounded-[8px] bg-primary"
                  />
                )}
                <span className="relative z-10">All tools</span>
                <span className="relative z-10 font-mono text-xs">{activeTools.length}</span>
              </button>

              <button
                type="button"
                onClick={() => updateParams(query, "", true)}
                aria-pressed={favoritesOnly}
                className={`relative flex min-h-[40px] w-full items-center justify-between rounded-[8px] px-3 text-left text-sm transition-colors ${favoritesOnly
                  ? "font-semibold text-[#121514]"
                  : "font-medium text-muted hover:bg-surface-muted hover:text-ink"
                  }`}
              >
                {favoritesOnly && (
                  <m.span
                    layoutId="directory-sidebar-pill"
                    transition={{ type: "spring", stiffness: 260, damping: 28, mass: 0.9 }}
                    aria-hidden="true"
                    className="absolute inset-0 rounded-[8px] border border-ink/20 bg-butter"
                  />
                )}
                <span className="relative z-10">Saved</span>
                <span className="relative z-10 font-mono text-xs">{hydrated ? favorites.length : 0}</span>
              </button>

              <div className="my-2 border-t border-line" />

              {categories.map((cat) => {
                const selected = category === cat.id && !favoritesOnly;
                const count = activeTools.filter((t) => t.category === cat.id).length;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => updateParams(query, selected ? "" : cat.id, false)}
                    aria-pressed={selected}
                    className={`relative flex min-h-[40px] w-full items-center justify-between rounded-[8px] px-3 text-left text-sm transition-colors ${selected
                      ? "font-semibold text-[#FAF8F4] dark:text-[#0A0E0D]"
                      : "font-medium text-muted hover:bg-surface-muted hover:text-ink"
                      }`}
                  >
                    {selected && (
                      <m.span
                        layoutId="directory-sidebar-pill"
                        transition={{ type: "spring", stiffness: 260, damping: 28, mass: 0.9 }}
                        aria-hidden="true"
                        className="absolute inset-0 rounded-[8px] bg-primary"
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-2">
                      <span
                        className="h-2.5 w-2.5 rounded-full border border-ink/30"
                        style={{ backgroundColor: cat.fill }}
                        aria-hidden="true"
                      />
                      {cat.name}
                    </span>
                    <span className="relative z-10 font-mono text-xs">{count}</span>
                  </button>
                );
              })}
            </nav>
          </aside>

          {/* Main directory area */}
          <div className="min-w-0 space-y-5">
            <div className="flex flex-col gap-3 md:flex-row md:items-center">
              <div className="relative flex-1">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <label htmlFor="tools-filter-search" className="sr-only">
                  Filter tools
                </label>
                <input
                  id="tools-filter-search"
                  type="search"
                  value={query}
                  onChange={(e) => updateParams(e.target.value, category)}
                  placeholder="Filter by name, keyword, or task…"
                  className="min-h-[44px] w-full rounded-[10px] border border-line-strong bg-surface pl-10 pr-4 text-sm text-ink placeholder:text-muted focus:border-primary focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <SegmentedControl
                  label="Sort tools"
                  options={SORT_OPTIONS}
                  value={sortBy}
                  onChange={handleSortChange}
                />
                <SegmentedControl
                  label="View mode"
                  options={VIEW_OPTIONS}
                  value={viewMode}
                  onChange={handleViewChange}
                />
              </div>

              {/* Mobile / tablet category selector */}
              <div className="lg:hidden">
                <label htmlFor="mobile-category-select" className="sr-only">
                  Category
                </label>
                <select
                  id="mobile-category-select"
                  value={favoritesOnly ? "__favorites__" : category}
                  onChange={(e) => {
                    const val = e.target.value;
                    if (val === "__favorites__") {
                      updateParams(query, "", true);
                    } else {
                      updateParams(query, val, false);
                    }
                  }}
                  className="min-h-[44px] w-full rounded-[10px] border border-line-strong bg-surface px-3 text-sm font-medium text-ink"
                >
                  <option value="">All categories ({activeTools.length})</option>
                  <option value="__favorites__">Saved ({hydrated ? favorites.length : 0})</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {results.length === 0 ? (
              <div className="studio-shadow rounded-[16px] border border-line-strong bg-surface p-8 text-center">
                <p className="font-display text-base font-bold text-ink">
                  {favoritesOnly ? "No saved tools yet" : "No matching tools"}
                </p>
                <p className="mt-1 text-sm text-muted">
                  {favoritesOnly
                    ? "Use the bookmark button on any tool card to save it here."
                    : "Clear the search or switch category to see all available utilities."}
                </p>
                <button
                  type="button"
                  onClick={() => updateParams("", "", false)}
                  className="th-btn mt-4 inline-flex min-h-[40px] items-center gap-1.5 rounded-[10px] border border-primary/30 bg-primary px-4 py-2 text-sm font-bold text-[#FAF8F4] dark:text-[#0A0E0D]"
                >
                  <span>Show all tools</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                </button>
              </div>
            ) : (
              <AnimatePresence mode="wait" initial={false}>
                <m.div
                  ref={gridRef}
                  key={activeTabKey}
                  initial={{ opacity: 0, x: slideDir * 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: slideDir * -20 }}
                  transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
                  className={
                    viewMode === "list"
                      ? "grid gap-3 sm:grid-cols-2"
                      : "grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
                  }
                >
                  {results.map((tool) => (
                    <div key={tool.id} data-flip-id={tool.id} className="th-sort-card h-full">
                      <ToolCard
                        tool={tool}
                        variant={viewMode === "list" ? "compact" : "standard"}
                        isFavorite={hydrated && isFavorite(tool.id)}
                        onToggleFavorite={toggleFavorite}
                        className="h-full"
                      />
                    </div>
                  ))}
                </m.div>
              </AnimatePresence>
            )}
          </div>
        </div>
      </div>
    </PageShell>
  );
}
