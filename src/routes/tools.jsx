import { useMemo } from "react";
import { useSearchParams } from "react-router";
import { LazyMotion } from "motion/react";
import * as m from "motion/react-m";

const loadDomMax = () => import("motion/react").then((r) => r.domMax);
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
    { title: `All Tools — ${siteConfig.brandName}` },
    {
      name: "description",
      content: `Search and filter all browser-based utilities on ${siteConfig.brandName}.`,
    },
    { tagName: "link", rel: "canonical", href: `${siteConfig.baseUrl}/tools` },
    { property: "og:title", content: `All Tools — ${siteConfig.brandName}` },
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

        <h1 className="mt-4 font-display text-4xl font-extrabold">
          {favoritesOnly ? "Saved favorites" : "All Tools"}
        </h1>
        <p className="mt-2 text-muted">
          Filter by category or search by task, keyword, or everyday phrase. Everything runs locally.
        </p>

        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 max-w-md">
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
              placeholder="Search tools…"
              className="min-h-[44px] w-full rounded-[12px] border-[1.5px] border-line bg-surface pl-10 pr-4 text-base text-ink placeholder:text-muted focus:border-primary"
            />
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
            <button
              type="button"
              onClick={() => updateParams(query, "", false)}
              aria-pressed={!category && !favoritesOnly}
              className={`min-h-[44px] rounded-full border-[1.5px] px-4 py-1.5 text-sm font-semibold transition-colors ${
                !category && !favoritesOnly
                  ? "border-ink bg-cobalt text-white"
                  : "border-line bg-surface text-ink hover:border-ink"
              }`}
            >
              All ({activeTools.length})
            </button>
            {categories.map((cat) => {
              const selected = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => updateParams(query, selected ? "" : cat.id, false)}
                  aria-pressed={selected}
                  className={`inline-flex min-h-[44px] items-center gap-2 rounded-full border-[1.5px] px-4 py-1.5 text-sm font-semibold transition-colors ${
                    selected
                      ? "border-ink bg-cobalt text-white"
                      : "border-line bg-surface text-ink hover:border-ink"
                  }`}
                >
                  <span
                    className="h-2.5 w-2.5 rounded-full border border-ink"
                    style={{ backgroundColor: cat.fill }}
                    aria-hidden="true"
                  />
                  {cat.name}
                </button>
              );
            })}
          </div>
        </div>

        <LazyMotion features={loadDomMax}>
          {results.length === 0 ? (
            <div className="mt-10 rounded-[20px] border-[1.5px] border-line bg-surface p-8 text-center">
              <p className="font-display text-lg font-bold">
                {favoritesOnly ? "No saved tools yet" : "No matching tools"}
              </p>
              <p className="mt-1 text-sm text-muted">
                {favoritesOnly
                  ? "Tap the bookmark icon on any tool card to save it here."
                  : "Clear the search or switch category to see all available utilities."}
              </p>
              <button
                type="button"
                onClick={() => updateParams("", "", false)}
                className="mt-4 inline-flex min-h-[44px] items-center rounded-[12px] border-[1.5px] border-ink bg-marigold px-5 py-2 text-sm font-semibold text-[#14123A]"
              >
                Show all tools
              </button>
            </div>
          ) : (
            <m.div
              layout
              transition={{ duration: 0.25 }}
              className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
            >
              {results.map((tool) => (
                <m.div key={tool.id} layout transition={{ duration: 0.25 }}>
                  <ToolCard
                    tool={tool}
                    isFavorite={hydrated && isFavorite(tool.id)}
                    onToggleFavorite={toggleFavorite}
                    className="h-full"
                  />
                </m.div>
              ))}
            </m.div>
          )}
        </LazyMotion>
      </div>
    </PageShell>
  );
}
