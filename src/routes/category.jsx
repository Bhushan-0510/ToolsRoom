import { Link, useParams } from "react-router";
import { m } from "motion/react";
import { categories, categoryById, getToolsByCategory } from "../registry/index.js";
import { ToolIcon } from "../registry/icons.js";
import { siteConfig } from "../site.config.js";
import { PageShell } from "../components/layout/PageShell.jsx";
import { BackButton } from "../components/layout/BackButton.jsx";
import { ToolCard } from "../components/cards/ToolCard.jsx";
import { useFavorites } from "../hooks/useFavorites.js";
import { useHydrated } from "../hooks/useHydrated.js";
import NotFound from "./not-found.jsx";

export function meta({ params }) {
  const cat = categoryById[params.id];
  if (!cat) {
    return [
      { title: `Not Found — ${siteConfig.brandName}` },
      { name: "robots", content: "noindex" },
    ];
  }
  return [
    { title: `${cat.name} Tools — ${siteConfig.brandName}` },
    { name: "description", content: cat.description },
    { tagName: "link", rel: "canonical", href: `${siteConfig.baseUrl}/category/${cat.id}` },
    { property: "og:title", content: `${cat.name} Tools — ${siteConfig.brandName}` },
    { property: "og:description", content: cat.description },
  ];
}

function CategoryWatermark({ categoryId }) {
  if (categoryId === "calculators") return "% ÷ ×";
  if (categoryId === "developer") return "{ }";
  if (categoryId === "text") return "Aa";
  return "▣ ◷";
}

export default function CategoryRoute() {
  const { id } = useParams();
  const cat = categoryById[id];
  const hydrated = useHydrated();
  const { isFavorite, toggleFavorite } = useFavorites();

  if (!cat) return <NotFound />;

  const items = getToolsByCategory(id);

  return (
    <PageShell>
      <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <BackButton fallbackTo="/" fallbackLabel="Back to home" />

            <nav aria-label="Breadcrumb" className="text-sm text-muted">
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <Link to="/" className="no-underline hover:text-ink">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link to="/tools" className="no-underline hover:text-ink">
                    Explore Tools
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li className="font-medium text-ink">{cat.name}</li>
              </ol>
            </nav>
          </div>

          {/* Sibling Category Gliding Bar */}
          <nav aria-label="Workshops" className="flex flex-wrap gap-1.5 rounded-[10px] border border-line bg-surface p-1">
            {categories.map((sibling) => {
              const isCurrent = sibling.id === cat.id;
              return (
                <Link
                  key={sibling.id}
                  to={`/category/${sibling.id}`}
                  className={`relative inline-flex min-h-[34px] items-center gap-1.5 rounded-[7px] px-2.5 text-xs font-semibold no-underline transition-colors ${
                    isCurrent ? "" : "text-muted hover:text-ink"
                  }`}
                  style={isCurrent ? { color: sibling.textOnFill } : undefined}
                >
                  {isCurrent && (
                    <m.span
                      layoutId="category-route-pill"
                      transition={{ type: "spring", stiffness: 260, damping: 28 }}
                      aria-hidden="true"
                      className="absolute inset-0 rounded-[7px] border border-ink/15"
                      style={{ backgroundColor: sibling.fill }}
                    />
                  )}
                  <span className="relative z-10">{sibling.name}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Full-Width Colored Workshop Hero Header */}
        <div
          className="studio-shadow relative mt-6 overflow-hidden rounded-[18px] border border-ink/15 p-6 sm:p-8"
          style={{ backgroundColor: cat.fill, color: cat.textOnFill }}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-3 right-6 select-none font-display text-7xl font-bold opacity-20 sm:text-8xl"
          >
            <CategoryWatermark categoryId={cat.id} />
          </span>

          <div className="relative flex flex-wrap items-center gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[12px] border border-ink/15 bg-[#FBFAF6] text-[#252722]">
              <ToolIcon name={cat.icon} className="h-6 w-6" />
            </span>
            <div>
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-xs font-bold">
                  {cat.number} · {cat.verb}
                </span>
                <span className="rounded-full border border-current/30 px-2.5 py-0.5 font-mono text-xs font-semibold">
                  {items.length} {items.length === 1 ? "tool" : "tools"}
                </span>
              </div>
              <h1 className="mt-1 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                {cat.name}
              </h1>
              <p className="mt-1 max-w-2xl text-sm opacity-90 sm:text-base">
                {cat.description}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((tool) => (
            <ToolCard
              key={tool.id}
              tool={tool}
              isFavorite={hydrated && isFavorite(tool.id)}
              onToggleFavorite={toggleFavorite}
            />
          ))}
        </div>
      </div>
    </PageShell>
  );
}
