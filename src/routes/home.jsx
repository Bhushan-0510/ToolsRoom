import { useMemo, useState } from "react";
import { LazyMotion } from "motion/react";
import * as m from "motion/react-m";
import { activeTools, taskChips, toolById } from "../registry/index.js";
import { siteConfig } from "../site.config.js";
import { PageShell } from "../components/layout/PageShell.jsx";
import { HeroWorkbench } from "../components/home/HeroWorkbench.jsx";
import { CategoryStations } from "../components/home/CategoryStations.jsx";
import { ToolCard } from "../components/cards/ToolCard.jsx";
import { useFavorites } from "../hooks/useFavorites.js";
import { useRecentTools } from "../hooks/useRecentTools.js";
import { useHydrated } from "../hooks/useHydrated.js";

const loadDomMax = () => import("motion/react").then((r) => r.domMax);

export function meta() {
  return [
    { title: `${siteConfig.brandName} — Everything you need. One toolkit.` },
    { name: "description", content: siteConfig.description },
    { tagName: "link", rel: "canonical", href: `${siteConfig.baseUrl}/` },
    { property: "og:title", content: `${siteConfig.brandName} — Everything you need. One toolkit.` },
    { property: "og:description", content: siteConfig.description },
    { property: "og:type", content: "website" },
    { property: "og:url", content: `${siteConfig.baseUrl}/` },
    { property: "og:image", content: `${siteConfig.baseUrl}${siteConfig.ogImage}` },
    { name: "twitter:card", content: "summary_large_image" },
  ];
}

export default function Home() {
  const [selectedTask, setSelectedTask] = useState("all");
  const hydrated = useHydrated();
  const { favorites, isFavorite, toggleFavorite } = useFavorites();
  const { recentTools } = useRecentTools();

  const favoriteTools = useMemo(
    () => favorites.map((id) => toolById[id]).filter(Boolean),
    [favorites]
  );

  const playgroundTools = useMemo(() => {
    if (selectedTask === "all") return activeTools;
    return activeTools.filter((t) => t.taskGroup === selectedTask);
  }, [selectedTask]);

  return (
    <PageShell>
      <HeroWorkbench />

      {/* Returning visitor: Recently used & Favorites near the top */}
      {hydrated && (recentTools.length > 0 || favoriteTools.length > 0) && (
        <section
          aria-labelledby="returning-heading"
          className="mx-auto max-w-[1200px] space-y-6 px-4 pt-10 sm:px-6"
        >
          <h2 id="returning-heading" className="font-display text-2xl font-extrabold">
            Pick up where you left off
          </h2>

          {recentTools.length > 0 && (
            <div>
              <h3 className="mb-3 text-sm font-bold text-muted">Recently used</h3>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {recentTools.slice(0, 3).map((tool) => (
                  <ToolCard
                    key={tool.id}
                    tool={tool}
                    isFavorite={isFavorite(tool.id)}
                    onToggleFavorite={toggleFavorite}
                  />
                ))}
              </div>
            </div>
          )}

          {favoriteTools.length > 0 && (
            <div>
              <h3 className="mb-3 text-sm font-bold text-muted">Saved favorites</h3>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {favoriteTools.map((tool) => (
                  <ToolCard
                    key={tool.id}
                    tool={tool}
                    isFavorite
                    onToggleFavorite={toggleFavorite}
                  />
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {/* Task chips + Uneven Living Tool Playground */}
      <section aria-labelledby="playground-heading" className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 id="playground-heading" className="font-display text-2xl font-extrabold sm:text-3xl">
              Interactive workbench
            </h2>
            <p className="mt-1 text-sm text-muted">
              Hover or focus any card to preview how it works.
            </p>
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by task">
            {taskChips.map((chip) => {
              const active = selectedTask === chip.id;
              return (
                <button
                  key={chip.id}
                  type="button"
                  onClick={() => setSelectedTask(chip.id)}
                  aria-pressed={active}
                  className={`min-h-[44px] rounded-full border px-4 py-1.5 text-sm font-semibold transition-colors ${
                    active
                      ? "border-ink bg-[#111115] text-[#C8FF2E]"
                      : "border-line bg-surface text-ink hover:border-ink"
                  }`}
                >
                  {chip.label}
                </button>
              );
            })}
          </div>
        </div>

        <LazyMotion features={loadDomMax}>
          <m.div
            layout
            transition={{ duration: 0.25 }}
            className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-6"
          >
            {playgroundTools.map((tool, index) => {
              const isFeaturedSize = selectedTask === "all" && (index === 0 || index === 5);
              const spanClass =
                isFeaturedSize
                  ? "lg:col-span-3"
                  : selectedTask === "all"
                    ? "lg:col-span-2"
                    : "lg:col-span-3";
              return (
                <m.div key={tool.id} layout transition={{ duration: 0.25 }} className={spanClass}>
                  <ToolCard
                    tool={tool}
                    featured={isFeaturedSize}
                    isFavorite={hydrated && isFavorite(tool.id)}
                    onToggleFavorite={toggleFavorite}
                    className="h-full"
                  />
                </m.div>
              );
            })}
          </m.div>
        </LazyMotion>
      </section>

      {/* Four Category Stations */}
      <CategoryStations
        isFavorite={(id) => hydrated && isFavorite(id)}
        onToggleFavorite={toggleFavorite}
      />
    </PageShell>
  );
}
