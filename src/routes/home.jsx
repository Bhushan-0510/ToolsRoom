import { useMemo } from "react";
import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { activeTools, toolById } from "../registry/index.js";
import { siteConfig } from "../site.config.js";
import { PageShell } from "../components/layout/PageShell.jsx";
import { HeroWorkbench } from "../components/home/HeroWorkbench.jsx";
import { EditorialMarquee } from "../components/home/EditorialMarquee.jsx";
import { CategoryStations } from "../components/home/CategoryStations.jsx";
import { ToolCard } from "../components/cards/ToolCard.jsx";
import { useFavorites } from "../hooks/useFavorites.js";
import { useRecentTools } from "../hooks/useRecentTools.js";
import { useHydrated } from "../hooks/useHydrated.js";

export function meta() {
  return [
    { title: `${siteConfig.brandName} — Small tools. Big time saved.` },
    { name: "description", content: siteConfig.description },
    { tagName: "link", rel: "canonical", href: `${siteConfig.baseUrl}/` },
    { property: "og:title", content: `${siteConfig.brandName} — Small tools. Big time saved.` },
    { property: "og:description", content: siteConfig.description },
    { property: "og:type", content: "website" },
    { property: "og:url", content: `${siteConfig.baseUrl}/` },
    { property: "og:image", content: `${siteConfig.baseUrl}${siteConfig.ogImage}` },
    { name: "twitter:card", content: "summary_large_image" },
  ];
}

export default function Home() {
  const hydrated = useHydrated();
  const { favorites, isFavorite, toggleFavorite } = useFavorites();
  const { recentTools } = useRecentTools();

  const featuredTools = useMemo(
    () => activeTools.filter((t) => t.featured).slice(0, 4),
    []
  );

  const favoriteTools = useMemo(
    () => favorites.map((id) => toolById[id]).filter(Boolean),
    [favorites]
  );

  const recentlyAdded = useMemo(
    () =>
      [...activeTools]
        .sort((a, b) => b.dateAdded.localeCompare(a.dateAdded))
        .slice(0, 3),
    []
  );

  return (
    <PageShell>
      <HeroWorkbench />
      <EditorialMarquee />

      {/* Featured tools — asymmetric 12-col playground */}
      {featuredTools.length > 0 && (
        <section
          aria-labelledby="featured-heading"
          className="mx-auto max-w-[1200px] px-4 pt-12 sm:px-6"
        >
          <div className="mb-5 flex items-baseline justify-between gap-4">
            <h2 id="featured-heading" className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
              Featured utilities
            </h2>
            <Link
              to="/tools"
              className="inline-flex items-center gap-1 text-sm font-semibold text-ink no-underline hover:opacity-75"
            >
              All {activeTools.length} tools
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-12">
            {featuredTools.map((tool, i) => (
              <div
                key={tool.id}
                className={i === 0 || i === 3 ? "lg:col-span-7" : "lg:col-span-5"}
              >
                <ToolCard
                  tool={tool}
                  isFavorite={hydrated && isFavorite(tool.id)}
                  onToggleFavorite={toggleFavorite}
                  className="h-full"
                />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Returning visitor: Recently used & Saved favorites */}
      {hydrated && (recentTools.length > 0 || favoriteTools.length > 0) && (
        <section
          aria-labelledby="returning-heading"
          className="mx-auto max-w-[1200px] space-y-6 px-4 pt-12 sm:px-6"
        >
          <h2 id="returning-heading" className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
            Pick up where you left off
          </h2>

          {recentTools.length > 0 && (
            <div>
              <h3 className="mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-muted">
                Recently used
              </h3>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {recentTools.slice(0, 3).map((tool) => (
                  <ToolCard
                    key={tool.id}
                    tool={tool}
                    variant="compact"
                    isFavorite={isFavorite(tool.id)}
                    onToggleFavorite={toggleFavorite}
                  />
                ))}
              </div>
            </div>
          )}

          {favoriteTools.length > 0 && (
            <div>
              <h3 className="mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-muted">
                Saved favorites
              </h3>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {favoriteTools.map((tool) => (
                  <ToolCard
                    key={tool.id}
                    tool={tool}
                    variant="compact"
                    isFavorite
                    onToggleFavorite={toggleFavorite}
                  />
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {/* Numbered Category Workshops */}
      <CategoryStations
        isFavorite={(id) => hydrated && isFavorite(id)}
        onToggleFavorite={toggleFavorite}
      />

      {/* Recently added */}
      {recentlyAdded.length > 0 && (
        <section
          aria-labelledby="recent-added-heading"
          className="mx-auto max-w-[1200px] px-4 pb-6 pt-2 sm:px-6"
        >
          <h2 id="recent-added-heading" className="mb-4 font-display text-2xl font-bold tracking-tight sm:text-3xl">
            Recently added
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {recentlyAdded.map((tool) => (
              <ToolCard
                key={tool.id}
                tool={tool}
                variant="compact"
                isFavorite={hydrated && isFavorite(tool.id)}
                onToggleFavorite={toggleFavorite}
              />
            ))}
          </div>
        </section>
      )}
    </PageShell>
  );
}
