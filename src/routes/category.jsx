import { Link, useParams } from "react-router";
import { categoryById, getToolsByCategory } from "../registry/index.js";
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

        <div className="mt-6 flex items-center gap-3.5 border-b border-line pb-5">
          <span
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] border border-ink"
            style={{ backgroundColor: cat.fill, color: cat.textOnFill }}
          >
            <ToolIcon name={cat.icon} className="h-5 w-5" />
          </span>
          <div>
            <div className="flex items-center gap-2.5">
              <span className="font-mono text-xs font-bold text-muted">{cat.number}</span>
              <h1 className="font-display text-3xl font-bold tracking-tight">{cat.name}</h1>
              <span className="rounded-full border border-line bg-surface px-2.5 py-0.5 font-mono text-xs font-medium text-muted">
                {items.length} {items.length === 1 ? "tool" : "tools"}
              </span>
            </div>
            <p className="mt-1 text-sm text-muted">{cat.description}</p>
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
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
