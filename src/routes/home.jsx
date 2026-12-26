import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router";
import { Search, ShieldCheck } from "lucide-react";
import { activeTools } from "../registry/index.js";
import { siteConfig } from "../site.config.js";
import { PageShell } from "../components/layout/PageShell.jsx";
import { FeaturedBento } from "../components/cards/FeaturedBento.jsx";
import { CategoryStations } from "../components/home/CategoryStations.jsx";
import { ToolCard } from "../components/cards/ToolCard.jsx";
import { useFavorites } from "../hooks/useFavorites.js";
import { useRecentTools } from "../hooks/useRecentTools.js";
import { useHydrated } from "../hooks/useHydrated.js";

const PLACEHOLDERS = [
  "Calculate 18% GST on ₹1,000…",
  "Format and validate JSON…",
  "Generate a QR code for a link…",
  "Compress a JPEG without uploading…",
  "Count words and reading time…",
];

export function meta() {
  return [
    { title: `${siteConfig.brandName} — ${siteConfig.tagline}` },
    { name: "description", content: siteConfig.description },
    { tagName: "link", rel: "canonical", href: `${siteConfig.baseUrl}/` },
    { property: "og:title", content: `${siteConfig.brandName} — ${siteConfig.tagline}` },
    { property: "og:description", content: siteConfig.description },
    { property: "og:type", content: "website" },
    { property: "og:url", content: `${siteConfig.baseUrl}/` },
    { property: "og:image", content: `${siteConfig.baseUrl}${siteConfig.ogImage}` },
    { name: "twitter:card", content: "summary_large_image" },
  ];
}

export default function Home() {
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);
  const [placeholderIdx, setPlaceholderIdx] = useState(0);
  const navigate = useNavigate();
  const hydrated = useHydrated();
  const { isFavorite, toggleFavorite } = useFavorites();
  const { recentTools } = useRecentTools();

  useEffect(() => {
    if (focused) return;
    if (typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const id = setInterval(() => {
      setPlaceholderIdx((i) => (i + 1) % PLACEHOLDERS.length);
    }, 3200);
    return () => clearInterval(id);
  }, [focused]);

  const featuredTools = useMemo(
    () => activeTools.filter((t) => t.featured),
    []
  );
  const popularTools = useMemo(
    () => activeTools.filter((t) => t.popular).slice(0, 5),
    []
  );
  const recentlyAdded = useMemo(
    () =>
      [...activeTools]
        .sort((a, b) => b.dateAdded.localeCompare(a.dateAdded))
        .slice(0, 3),
    []
  );

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const q = query.trim();
    navigate(q ? `/tools?q=${encodeURIComponent(q)}` : "/tools");
  };

  return (
    <PageShell>
      {/* Hero */}
      <section className="relative overflow-hidden border-b-[1.5px] border-line bg-bg py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="relative mx-auto max-w-3xl text-center">
            {/* Decorative stickers (desktop & tablet only, aria-hidden) */}
            <div
              aria-hidden="true"
              className="pointer-events-none hidden md:block"
            >
              <span className="workbench-shadow th-animate-rise absolute -left-24 top-2 -rotate-6 rounded-[12px] border-[1.5px] border-ink bg-[#FF7A59] px-3 py-1.5 font-mono text-xs font-bold text-[#17161D]">
                18% GST
              </span>
              <span className="workbench-shadow th-animate-rise absolute -right-24 top-4 rotate-6 rounded-[12px] border-[1.5px] border-ink bg-[#B9A6FF] px-3 py-1.5 font-mono text-xs font-bold text-[#17161D]">
                camelCase
              </span>
              <span className="workbench-shadow th-animate-rise absolute -left-16 bottom-2 rotate-3 rounded-[12px] border-[1.5px] border-ink bg-[#C6F432] px-3 py-1.5 font-mono text-xs font-bold text-[#17161D]">
                {"{ json }"}
              </span>
              <span className="workbench-shadow th-animate-rise absolute -right-16 bottom-0 -rotate-3 rounded-[12px] border-[1.5px] border-ink bg-[#4FD8C4] px-3 py-1.5 font-mono text-xs font-bold text-[#17161D]">
                25:00
              </span>
            </div>

            <div className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-ink bg-highlight px-3.5 py-1 font-mono text-xs font-bold text-[#17161D]">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span>100% browser-side · Zero uploads</span>
            </div>

            <h1
              className="th-animate-rise mt-5 font-display font-extrabold leading-[1.03] tracking-tight text-ink"
              style={{ fontSize: "clamp(2.75rem, 7vw, 5.25rem)" }}
            >
              Useful tools that stay on your device.
            </h1>

            <p className="mx-auto mt-4 max-w-xl text-base text-muted sm:text-lg">
              Calculators, text utilities, developer helpers, and everyday tools that run locally in your browser with no accounts or tracking.
            </p>

            <form
              onSubmit={handleSearchSubmit}
              className="workbench-shadow mx-auto mt-8 flex max-w-xl items-center gap-2 rounded-[16px] border-[1.5px] border-ink bg-surface p-2"
            >
              <Search className="ml-2 h-5 w-5 shrink-0 text-muted" aria-hidden="true" />
              <label htmlFor="hero-search" className="sr-only">
                Search tools
              </label>
              <input
                id="hero-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
                placeholder={PLACEHOLDERS[placeholderIdx]}
                className="min-h-[44px] w-full bg-transparent px-2 text-base text-ink placeholder:text-muted focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex min-h-[44px] shrink-0 items-center rounded-[12px] border-[1.5px] border-ink bg-primary px-5 py-2 font-semibold text-white transition-colors hover:opacity-95"
              >
                Find tool
              </button>
            </form>

            {popularTools.length > 0 && (
              <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
                <span className="text-xs font-semibold uppercase tracking-wide text-muted">
                  Quick picks:
                </span>
                {popularTools.map((tool) => (
                  <Link
                    key={tool.id}
                    to={tool.route}
                    className="inline-flex min-h-[36px] items-center rounded-full border-[1.5px] border-line bg-surface px-3.5 py-1 text-xs font-semibold text-ink transition-colors hover:border-ink hover:bg-highlight hover:text-[#17161D]"
                  >
                    {tool.name}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Featured Bento */}
      <FeaturedBento tools={featuredTools.length > 0 ? featuredTools : activeTools} />

      {/* Four Category Stations */}
      <CategoryStations isFavorite={isFavorite} onToggleFavorite={toggleFavorite} />

      {/* Recently Used (client-only after hydration, hidden when empty) */}
      {hydrated && recentTools.length > 0 && (
        <section aria-labelledby="recent-used-heading" className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6">
          <h2 id="recent-used-heading" className="font-display text-2xl font-extrabold">
            Recently used on this device
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {recentTools.map((tool) => (
              <ToolCard
                key={tool.id}
                tool={tool}
                isFavorite={isFavorite(tool.id)}
                onToggleFavorite={toggleFavorite}
              />
            ))}
          </div>
        </section>
      )}

      {/* Recently Added */}
      {recentlyAdded.length > 0 && (
        <section aria-labelledby="recent-added-heading" className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6">
          <h2 id="recent-added-heading" className="font-display text-2xl font-extrabold">
            Recently added
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {recentlyAdded.map((tool) => (
              <ToolCard
                key={tool.id}
                tool={tool}
                isFavorite={isFavorite(tool.id)}
                onToggleFavorite={toggleFavorite}
              />
            ))}
          </div>
        </section>
      )}
    </PageShell>
  );
}
