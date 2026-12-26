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
                <Link to="/" className="hover:text-ink hover:underline">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link to="/tools" className="hover:text-ink hover:underline">
                  Tools
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="font-semibold text-ink">{cat.name}</li>
            </ol>
          </nav>
        </div>

        <div className="mt-6 flex items-center gap-4">
          <span
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[12px] border-[1.5px] border-ink text-[#14123A]"
            style={{ backgroundColor: cat.fill }}
          >
            <ToolIcon name={cat.icon} className="h-6 w-6" />
          </span>
          <div>
            <h1 className="font-display text-3xl font-extrabold sm:text-4xl">{cat.name}</h1>
            <p className="mt-1 text-muted">{cat.description}</p>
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
