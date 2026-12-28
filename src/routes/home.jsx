import { useMemo, useRef } from "react";
import { Link } from "react-router";
import { ArrowRight, Cpu, Keyboard, ShieldCheck } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { activeTools, toolById } from "../registry/index.js";
import { siteConfig } from "../site.config.js";
import { PageShell } from "../components/layout/PageShell.jsx";
import { HeroWorkbench } from "../components/home/HeroWorkbench.jsx";
import { EditorialMarquee } from "../components/home/EditorialMarquee.jsx";
import { CategoryStations } from "../components/home/CategoryStations.jsx";
import { SuggestionBanner } from "../components/home/SuggestionBanner.jsx";
import { ToolCard } from "../components/cards/ToolCard.jsx";
import { useFavorites } from "../hooks/useFavorites.js";
import { useRecentTools } from "../hooks/useRecentTools.js";
import { useHydrated } from "../hooks/useHydrated.js";
import { useDeferredGSAP } from "../hooks/useDeferredGSAP.js";

gsap.registerPlugin(ScrollTrigger);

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
  const sectionsRef = useRef(null);

  useDeferredGSAP(
    sectionsRef,
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const blocks = gsap.utils.toArray(".th-reveal-section", sectionsRef.current);
        blocks.forEach((el) => {
          gsap.from(el, {
            y: 44,
            opacity: 0,
            duration: 0.68,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: el,
              start: "top 86%",
              once: true,
            },
          });
        });

        // Dramatic Clip-Path Mask Reveal on Featured Stage
        const featuredStage = sectionsRef.current?.querySelector(".th-featured-stage");
        if (featuredStage) {
          gsap.fromTo(
            featuredStage,
            { clipPath: "inset(6% 3% round 28px)", y: 32 },
            {
              clipPath: "inset(0% 0% round 0px)",
              y: 0,
              ease: "none",
              scrollTrigger: {
                trigger: featuredStage,
                start: "top 92%",
                end: "top 42%",
                scrub: 0.65,
              },
            }
          );
        }

        // Opposing Vector Bento Card Entrances
        const spotlight = sectionsRef.current?.querySelector(".th-bento-spotlight");
        if (spotlight) {
          gsap.from(spotlight, {
            y: 48,
            scale: 0.96,
            opacity: 0,
            duration: 0.7,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: ".th-bento-grid",
              start: "top 84%",
              once: true,
            },
          });
        }

        const bentoCards = gsap.utils.toArray(".th-bento-card", sectionsRef.current);
        bentoCards.forEach((card, index) => {
          const offsetX = index === 0 ? -44 : index === 2 ? 44 : 0;
          gsap.from(card, {
            x: offsetX,
            y: 52,
            scale: 0.94,
            opacity: 0,
            duration: 0.68,
            delay: index * 0.08,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: ".th-bento-grid",
              start: "top 82%",
              once: true,
            },
          });
        });
      });

      return () => mm.revert();
    },
    { rootMargin: "80px 0px" }
  );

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

      <div ref={sectionsRef}>
        {/* Featured tools — Spotlight + Asymmetric 3-up Bento */}
        {featuredTools.length > 0 && (
          <section
            aria-labelledby="featured-heading"
            className="th-featured-stage mx-auto max-w-[1200px] px-4 pt-14 sm:px-6"
          >
            <div className="mb-6 flex items-end justify-between gap-4 border-b border-line pb-4">
              <div>
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
                  Curated picks
                </span>
                <h2 id="featured-heading" className="mt-1 font-display text-2xl font-bold tracking-tight sm:text-3xl">
                  Featured utilities
                </h2>
              </div>
              <Link
                to="/tools"
                className="inline-flex items-center gap-1 text-sm font-semibold text-ink no-underline hover:text-primary"
              >
                All {activeTools.length} tools
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </div>

            <div className="th-bento-grid grid gap-4 lg:grid-cols-12">
              {featuredTools[0] && (
                <div className="th-bento-spotlight lg:col-span-12">
                  <ToolCard
                    tool={featuredTools[0]}
                    variant="spotlight"
                    isFavorite={hydrated && isFavorite(featuredTools[0].id)}
                    onToggleFavorite={toggleFavorite}
                  />
                </div>
              )}

              {featuredTools.slice(1).map((tool, i) => (
                <div
                  key={tool.id}
                  className={`th-bento-card ${
                    i === 0 ? "lg:col-span-5" : i === 1 ? "lg:col-span-4" : "lg:col-span-3"
                  }`}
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
            className="th-reveal-section mx-auto max-w-[1200px] space-y-6 px-4 pt-14 sm:px-6"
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

        {/* Interactive Category Workshops Switcher on Soft Secondary Band */}
        <div className="mt-14 border-y border-line bg-surface-muted/55">
          <CategoryStations
            isFavorite={(id) => hydrated && isFavorite(id)}
            onToggleFavorite={toggleFavorite}
          />
        </div>

        {/* Recently added */}
        {recentlyAdded.length > 0 && (
          <section
            aria-labelledby="recent-added-heading"
            className="th-reveal-section mx-auto max-w-[1200px] px-4 pt-14 sm:px-6"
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

        {/* Lower-Page Local-First Craft Manifesto Strip */}
        <section
          aria-labelledby="craft-heading"
          className="th-reveal-section mx-auto max-w-[1200px] px-4 pb-6 pt-14 sm:px-6"
        >
          <div className="studio-shadow overflow-hidden rounded-[18px] border border-line-strong bg-surface">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line-strong bg-[#0E6251] px-6 py-4 text-[#FBFAF6]">
              <h2 id="craft-heading" className="font-display text-lg font-bold">
                Why ToolsRoom runs inside your browser
              </h2>
              <span className="font-mono text-xs font-bold text-[#C6F7E5]">0 NETWORK PAYLOADS</span>
            </div>
            <div className="grid divide-y divide-line md:grid-cols-3 md:divide-x md:divide-y-0">
              <div className="p-6">
                <ShieldCheck className="h-5 w-5 text-ink" strokeWidth={1.5} aria-hidden="true" />
                <h3 className="mt-3 font-display text-base font-bold text-ink">
                  Zero server uploads
                </h3>
                <p className="mt-1.5 text-sm text-muted">
                  Images, JSON payloads, and tax figures never leave your tab. No accounts, cookies, or tracking pixels.
                </p>
              </div>
              <div className="p-6">
                <Cpu className="h-5 w-5 text-ink" strokeWidth={1.5} aria-hidden="true" />
                <h3 className="mt-3 font-display text-base font-bold text-ink">
                  Isolated Web Workers
                </h3>
                <p className="mt-1.5 text-sm text-muted">
                  Heavy JSON parsing and image compression execute off the main thread while tool bundles lazy-load on demand.
                </p>
              </div>
              <div className="p-6">
                <Keyboard className="h-5 w-5 text-ink" strokeWidth={1.5} aria-hidden="true" />
                <h3 className="mt-3 font-display text-base font-bold text-ink">
                  Keyboard-first speed
                </h3>
                <p className="mt-1.5 text-sm text-muted">
                  Jump anywhere with{" "}
                  <kbd className="rounded border border-line bg-surface-muted px-1.5 py-0.5 font-mono text-xs text-ink">
                    Ctrl+K
                  </kbd>{" "}
                  or{" "}
                  <kbd className="rounded border border-line bg-surface-muted px-1.5 py-0.5 font-mono text-xs text-ink">
                    /
                  </kbd>{" "}
                  and paste content directly into the search bar.
                </p>
              </div>
            </div>
          </div>
        </section>

        <SuggestionBanner />
      </div>
    </PageShell>
  );
}
