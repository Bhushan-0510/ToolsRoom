import { createElement, Suspense, useEffect } from "react";
import { Link, useParams } from "react-router";
import { ShieldCheck } from "lucide-react";
import { categoryById, getRelatedTools, toolById } from "../registry/index.js";
import { getToolComponent } from "../registry/loaders.js";
import { ToolIcon } from "../registry/icons.js";
import { siteConfig } from "../site.config.js";
import { PageShell } from "../components/layout/PageShell.jsx";
import { BackButton } from "../components/layout/BackButton.jsx";
import { ToolErrorBoundary } from "../components/common/ErrorBoundary.jsx";
import { FavoriteButton } from "../components/common/FavoriteButton.jsx";
import { ToolCard } from "../components/cards/ToolCard.jsx";
import { useFavorites } from "../hooks/useFavorites.js";
import { useRecentTools } from "../hooks/useRecentTools.js";
import { useHydrated } from "../hooks/useHydrated.js";
import NotFound from "./not-found.jsx";

export function meta({ params }) {
  const tool = toolById[params.id];
  if (!tool) {
    return [
      { title: `Not Found — ${siteConfig.brandName}` },
      { name: "robots", content: "noindex" },
    ];
  }
  const url = `${siteConfig.baseUrl}${tool.route}`;
  return [
    { title: `${tool.seo.title} | ${siteConfig.brandName}` },
    { name: "description", content: tool.seo.description },
    { tagName: "link", rel: "canonical", href: url },
    { property: "og:title", content: `${tool.seo.title} | ${siteConfig.brandName}` },
    { property: "og:description", content: tool.seo.description },
    { property: "og:type", content: "website" },
    { property: "og:url", content: url },
    { property: "og:image", content: `${siteConfig.baseUrl}${siteConfig.ogImage}` },
    { name: "twitter:card", content: "summary_large_image" },
  ];
}

export default function ToolRoute() {
  const { id } = useParams();
  const tool = toolById[id];
  const hydrated = useHydrated();
  const { isFavorite, toggleFavorite } = useFavorites();
  const { recordToolVisit } = useRecentTools();

  useEffect(() => {
    if (tool?.id) {
      recordToolVisit(tool.id);
    }
  }, [tool?.id, recordToolVisit]);

  if (!tool) return <NotFound />;

  const cat = categoryById[tool.category];
  const ToolComponent = getToolComponent(tool.id);
  const related = getRelatedTools(tool, 3);

  const webAppJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: tool.name,
    description: tool.seo.description,
    url: `${siteConfig.baseUrl}${tool.route}`,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any",
    isAccessibleForFree: true,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${siteConfig.baseUrl}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: cat?.name || tool.category,
        item: `${siteConfig.baseUrl}/category/${tool.category}`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: tool.name,
        item: `${siteConfig.baseUrl}${tool.route}`,
      },
    ],
  };

  return (
    <PageShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <div className="mx-auto max-w-[1200px] px-4 py-6 sm:px-6">
        <div className="flex flex-wrap items-center gap-3">
          <BackButton
            fallbackTo={`/category/${tool.category}`}
            fallbackLabel={`Back to ${cat?.name || "tools"}`}
          />

          <nav aria-label="Breadcrumb" className="text-sm text-muted">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link to="/" className="no-underline hover:text-ink">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link to={`/category/${tool.category}`} className="no-underline hover:text-ink">
                  {cat?.name}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="font-medium text-ink">{tool.name}</li>
            </ol>
          </nav>
        </div>

        <div className="mt-5 flex flex-wrap items-start justify-between gap-4 border-b border-line pb-5">
          <div className="flex items-start gap-3.5">
            <span
              className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] border border-ink"
              style={{
                backgroundColor: cat?.fill || "#F3CF4D",
                color: cat?.textOnFill || "#191A1C",
              }}
            >
              <ToolIcon name={tool.icon} className="h-5 w-5" />
            </span>
            <div>
              <h1 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                {tool.name}
              </h1>
              <p className="mt-1 max-w-2xl text-sm text-muted sm:text-base">
                {tool.description}
              </p>
            </div>
          </div>

          <FavoriteButton
            active={hydrated && isFavorite(tool.id)}
            onToggle={() => toggleFavorite(tool.id)}
            toolName={tool.name}
          />
        </div>

        <div className="mt-6 grid gap-8 lg:grid-cols-12">
          {/* Primary Tool Workspace */}
          <div className="lg:col-span-8">
            <ToolErrorBoundary key={tool.id}>
              {hydrated && ToolComponent ? (
                <Suspense
                  fallback={
                    <div
                      aria-busy="true"
                      className="h-64 animate-pulse rounded-[12px] border border-line bg-surface"
                    />
                  }
                >
                  {createElement(ToolComponent)}
                </Suspense>
              ) : (
                <div className="h-64 rounded-[12px] border border-line bg-surface p-6 text-sm text-muted">
                  Preparing workspace…
                </div>
              )}
            </ToolErrorBoundary>
          </div>

          {/* Info Column */}
          <aside className="space-y-5 lg:col-span-4">
            <div className="studio-shadow rounded-[12px] border border-ink bg-[#A9D2BD] p-4 text-[#191A1C]">
              <div className="flex items-center gap-2 font-display text-sm font-bold">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>Your input stays in this browser</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#191A1C]/85">
                All calculations and file processing run locally on your device. Nothing is uploaded or stored on a server.
              </p>
            </div>

            <section className="rounded-[12px] border border-line bg-surface p-5">
              <h2 className="text-base font-semibold text-ink">How it works</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">{tool.content.howItWorks}</p>
            </section>

            {tool.content.faq.length > 0 && (
              <section className="rounded-[12px] border border-line bg-surface p-5">
                <h2 className="text-base font-semibold text-ink">FAQ</h2>
                <dl className="mt-3 space-y-4">
                  {tool.content.faq.map((item, idx) => (
                    <div key={idx}>
                      <dt className="text-sm font-medium text-ink">{item.q}</dt>
                      <dd className="mt-1 text-sm text-muted">{item.a}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            )}
          </aside>
        </div>

        {related.length > 0 && (
          <section aria-labelledby="related-heading" className="mt-12 border-t border-line pt-8">
            <h2 id="related-heading" className="text-xl font-semibold tracking-tight">
              More in {cat?.name}
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((rel) => (
                <ToolCard
                  key={rel.id}
                  tool={rel}
                  isFavorite={hydrated && isFavorite(rel.id)}
                  onToggleFavorite={toggleFavorite}
                />
              ))}
            </div>
          </section>
        )}
      </div>
    </PageShell>
  );
}
