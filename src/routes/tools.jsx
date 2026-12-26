import { useMemo } from "react";
import { useSearchParams } from "react-router";
import { Search } from "lucide-react";
import { activeTools, categories } from "../registry/index.js";
import { siteConfig } from "../site.config.js";
import { PageShell } from "../components/layout/PageShell.jsx";
import { BackButton } from "../components/layout/BackButton.jsx";
import { ToolCard } from "../components/cards/ToolCard.jsx";
import { useFavorites } from "../hooks/useFavorites.js";
import { useHydrated } from "../hooks/useHydrated.js";
import { searchTools } from "../utils/search.js";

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

export default function ToolsRoute() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("q") || "";
  const category = searchParams.get("category") || "";
  const favoritesOnly = searchParams.get("favorites") === "1";
  const hydrated = useHydrated();
  const { favorites, isFavorite, toggleFavorite } = useFavorites();

  const baseList = useMemo(() => {
    if (!favoritesOnly) return activeTools;
    return activeTools.filter((t) => favorites.includes(t.id));
  }, [favoritesOnly, favorites]);

  const results = useMemo(
    () => searchTools(baseList, query, category),
    [baseList, query, category]
  );

  const updateParams = (nextQ, nextCat, nextFav = favoritesOnly) => {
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

        <div className="mt-4 flex flex-wrap items-baseline justify-between gap-4 border-b border-line pb-5">
          <div>
            <h1 className="font-display text-3xl font-bold tracking-tight">
              {favoritesOnly ? "Saved favorites" : "Explore tools"}
            </h1>
            <p className="mt-1 text-sm text-muted">
              Browse the full directory or filter by category. Everything runs locally.
            </p>
          </div>
          <p className="font-mono text-sm font-medium text-muted" aria-live="polite">
            {results.length} {results.length === 1 ? "tool" : "tools"}
          </p>
        </div>

        <div className="mt-6 grid gap-8 lg:grid-cols-[220px_1fr]">
          {/* Desktop compact category sidebar */}
          <aside aria-label="Category filters" className="hidden lg:block">
            <nav className="sticky top-20 space-y-1">
              <button
                type="button"
                onClick={() => updateParams(query, "", false)}
                aria-pressed={!category && !favoritesOnly}
                className={`flex min-h-[40px] w-full items-center justify-between rounded-[8px] px-3 text-left text-sm font-medium transition-colors ${
                  !category && !favoritesOnly
                    ? "bg-[#191A1C] font-semibold text-[#F4F0E7]"
                    : "text-muted hover:bg-surface-muted hover:text-ink"
                }`}
              >
                <span>All tools</span>
                <span className="font-mono text-xs">{activeTools.length}</span>
              </button>

              <button
                type="button"
                onClick={() => updateParams(query, "", true)}
                aria-pressed={favoritesOnly}
                className={`flex min-h-[40px] w-full items-center justify-between rounded-[8px] px-3 text-left text-sm font-medium transition-colors ${
                  favoritesOnly
                    ? "bg-[#F3CF4D] font-semibold text-[#191A1C]"
                    : "text-muted hover:bg-surface-muted hover:text-ink"
                }`}
              >
                <span>Saved</span>
                <span className="font-mono text-xs">{hydrated ? favorites.length : 0}</span>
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
                    className={`flex min-h-[40px] w-full items-center justify-between rounded-[8px] px-3 text-left text-sm font-medium transition-colors ${
                      selected
                        ? "bg-[#191A1C] font-semibold text-[#F4F0E7]"
                        : "text-muted hover:bg-surface-muted hover:text-ink"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span
                        className="h-2.5 w-2.5 rounded-full border border-ink/40"
                        style={{ backgroundColor: cat.fill }}
                        aria-hidden="true"
                      />
                      {cat.name}
                    </span>
                    <span className="font-mono text-xs">{count}</span>
                  </button>
                );
              })}
            </nav>
          </aside>

          {/* Main directory area */}
          <div className="min-w-0 space-y-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative flex-1">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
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
                  className="min-h-[44px] w-full rounded-[10px] border border-ink/70 bg-surface pl-10 pr-4 text-sm text-ink placeholder:text-muted focus:border-ink focus:outline-none"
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
                  className="min-h-[44px] w-full rounded-[10px] border border-ink/70 bg-surface px-3 text-sm font-medium text-ink"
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
              <div className="rounded-[12px] border border-ink bg-surface p-8 text-center">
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
                  className="mt-4 inline-flex min-h-[40px] items-center rounded-[10px] border border-ink bg-[#F3CF4D] px-4 py-2 text-sm font-bold text-[#191A1C]"
                >
                  Show all tools
                </button>
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {results.map((tool) => (
                  <ToolCard
                    key={tool.id}
                    tool={tool}
                    isFavorite={hydrated && isFavorite(tool.id)}
                    onToggleFavorite={toggleFavorite}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </PageShell>
  );
}
