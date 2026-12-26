import { useMemo } from "react";
import { useSearchParams } from "react-router";
import { domMax, LazyMotion } from "motion/react";
import * as m from "motion/react-m";
import { Search } from "lucide-react";
import { activeTools, categories } from "../registry/index.js";
import { siteConfig } from "../site.config.js";
import { PageShell } from "../components/layout/PageShell.jsx";
import { ToolCard } from "../components/cards/ToolCard.jsx";
import { useFavorites } from "../hooks/useFavorites.js";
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
  const { isFavorite, toggleFavorite } = useFavorites();

  const results = useMemo(
    () => searchTools(activeTools, query, category),
    [query, category]
  );

  const updateParams = (nextQ, nextCat) => {
    const next = new URLSearchParams();
    if (nextQ) next.set("q", nextQ);
    if (nextCat) next.set("category", nextCat);
    setSearchParams(next, { replace: true });
  };

  return (
    <PageShell>
      <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6">
        <h1 className="font-display text-4xl font-extrabold">All Tools</h1>
        <p className="mt-2 text-muted">
          Filter by category or search by name, keyword, or task. Everything runs locally.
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
              onClick={() => updateParams(query, "")}
              aria-pressed={!category}
              className={`min-h-[44px] rounded-full border-[1.5px] px-4 py-1.5 text-sm font-semibold transition-colors ${
                !category
                  ? "border-ink bg-highlight text-[#17161D]"
                  : "border-line bg-surface text-muted hover:text-ink"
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
                  onClick={() => updateParams(query, selected ? "" : cat.id)}
                  aria-pressed={selected}
                  className={`inline-flex min-h-[44px] items-center gap-2 rounded-full border-[1.5px] px-4 py-1.5 text-sm font-semibold transition-colors ${
                    selected
                      ? "border-ink bg-highlight text-[#17161D]"
                      : "border-line bg-surface text-muted hover:text-ink"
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

        <LazyMotion features={domMax}>
          {results.length === 0 ? (
            <div className="mt-10 rounded-[20px] border-[1.5px] border-line bg-surface p-8 text-center">
              <p className="font-display text-lg font-bold">No matching tools</p>
              <p className="mt-1 text-sm text-muted">
                Clear the search or switch category to see all available utilities.
              </p>
              <button
                type="button"
                onClick={() => updateParams("", "")}
                className="mt-4 inline-flex min-h-[44px] items-center rounded-[12px] border-[1.5px] border-ink bg-highlight px-5 py-2 text-sm font-semibold text-[#17161D]"
              >
                Reset filters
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
                    isFavorite={isFavorite(tool.id)}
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
