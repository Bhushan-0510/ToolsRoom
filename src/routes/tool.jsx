import { createElement, Suspense, useEffect } from "react";
import { Link, useParams } from "react-router";
import { ShieldCheck } from "lucide-react";
import { m } from "motion/react";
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

function ToolWorkspaceSkeleton() {
  return (
    <div
      role="status"
      aria-busy="true"
      className="space-y-4 rounded-[14px] border border-line bg-surface p-5 sm:p-6"
    >
      <span className="sr-only">Loading tool workspace</span>
      <div className="flex items-center justify-between gap-4">
        <div className="th-skeleton-bone h-5 w-40 rounded-[6px] bg-surface-muted" />
        <div className="th-skeleton-bone h-8 w-24 rounded-[8px] bg-surface-muted" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="th-skeleton-bone h-28 rounded-[10px] bg-surface-muted" />
        <div className="th-skeleton-bone h-28 rounded-[10px] bg-surface-muted" />
      </div>
      <div className="th-skeleton-bone h-16 rounded-[10px] bg-surface-muted" />
    </div>
  );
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

        {/* Studio Workbench Header Band */}
        <div className="studio-shadow relative mt-5 overflow-hidden rounded-[18px] border border-line-strong bg-surface p-5 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <span
                className="mt-0.5 flex h-12 w-12 shrink-0 items-center justify-center rounded-[11px] border border-ink/15"
                style={{
                  backgroundColor: cat?.fill || "#DFB33E",
                  color: cat?.textOnFill || "#121514",
                }}
              >
                <ToolIcon name={tool.icon} className="h-5 w-5" />
              </span>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-semibold uppercase tracking-wide text-muted">
                    {cat?.number} · {cat?.name}
                  </span>
                  <span className="rounded-full border border-line bg-surface-muted px-2 py-0.5 font-mono text-[11px] font-medium text-ink">
                    Local browser tool
                  </span>
                </div>
                <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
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
        </div>

        <div className="mt-6 grid gap-8 lg:grid-cols-12">
          {/* Primary Tool Workspace with Skeleton Handoff */}
          <div className="lg:col-span-8">
            <ToolErrorBoundary key={tool.id}>
              {hydrated && ToolComponent ? (
                <Suspense fallback={<ToolWorkspaceSkeleton />}>
                  <m.div
                    key={tool.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
                  >
                    {createElement(ToolComponent)}
                  </m.div>
                </Suspense>
              ) : (
                <ToolWorkspaceSkeleton />
              )}
            </ToolErrorBoundary>
          </div>

          {/* Sticky Inspector Column */}
          <aside className="space-y-5 lg:col-span-4 lg:sticky lg:top-20 lg:self-start">
            <div className="studio-shadow rounded-[14px] border border-primary/25 bg-accent-soft p-4 text-ink">
              <div className="flex items-center gap-2 font-display text-sm font-bold text-primary">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>Your input stays in this browser</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">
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
