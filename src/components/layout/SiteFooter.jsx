import { useRef } from "react";
import { Link } from "react-router";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { categories, getToolsByCategory } from "../../registry/index.js";
import { siteConfig } from "../../site.config.js";
import { BrandLogo } from "../common/BrandLogo.jsx";
import { getActiveLenis } from "../../hooks/useSmoothScroll.js";
import { useDeferredGSAP } from "../../hooks/useDeferredGSAP.js";

gsap.registerPlugin(ScrollTrigger);

export function SiteFooter() {
  const footerRef = useRef(null);

  useDeferredGSAP(
    footerRef,
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".th-footer-inner",
          { y: 96, scale: 0.97 },
          {
            y: 0,
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: footerRef.current,
              start: "top bottom",
              end: "bottom bottom",
              scrub: 0.65,
            },
          }
        );
      });

      return () => mm.revert();
    },
    { rootMargin: "380px 0px" }
  );

  const handleBackToTop = () => {
    const lenis = getActiveLenis();
    if (lenis) {
      lenis.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer
      ref={footerRef}
      className="relative z-0 -mt-10 overflow-hidden border-t border-white/10 bg-[#0D1614] pt-28 pb-14 text-[#F1EFEA]"
    >
      {/* Subtle Spruce Top Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-56 opacity-40"
        style={{
          background:
            "radial-gradient(ellipse 65% 100% at 50% 0%, rgba(62,214,164,0.16), transparent)",
        }}
      />
      {/* Subtle dark drafting dot texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(241,239,234,0.22) 1px, transparent 0)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="th-footer-inner relative mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6 border-b border-white/10 pb-10">
          <p className="max-w-2xl font-display text-3xl font-bold tracking-tight text-[#F1EFEA] sm:text-5xl">
            Built for the <span className="font-editorial font-normal text-[#3ED6A4]">things</span> you do every day.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/tools"
              className="th-btn inline-flex min-h-[44px] items-center rounded-[10px] border border-[#3ED6A4]/50 bg-[#3ED6A4] px-5 py-2 font-display text-sm font-bold text-[#0A0E0D] no-underline hover:opacity-90"
            >
              Explore all tools
            </Link>
            <button
              type="button"
              onClick={handleBackToTop}
              aria-label="Scroll to top"
              className="th-btn inline-flex h-[44px] w-[44px] items-center justify-center rounded-[10px] border border-white/15 bg-[#14201D] text-[#F1EFEA] hover:border-[#3ED6A4]"
            >
              <ArrowUp className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          <div className="sm:col-span-2 lg:col-span-1">
            <Link
              to="/"
              className="inline-flex items-center no-underline"
              aria-label="ToolsRoom home"
            >
              <BrandLogo variant="light" className="h-7 w-auto" />
            </Link>
            <p className="mt-2.5 text-sm leading-relaxed text-[#9AA39E]">
              {siteConfig.tagline}
            </p>
            <ul className="mt-4 flex flex-wrap gap-4 text-sm font-medium lg:flex-col lg:gap-2">
              <li>
                <Link to="/about" className="text-[#F1EFEA] no-underline hover:text-[#3ED6A4]">
                  About
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="text-[#F1EFEA] no-underline hover:text-[#3ED6A4]">
                  Privacy
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-[#F1EFEA] no-underline hover:text-[#3ED6A4]">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {categories.map((cat) => {
            const list = getToolsByCategory(cat.id);
            if (list.length === 0) return null;
            return (
              <div key={cat.id}>
                <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#3ED6A4]">
                  <Link to={`/category/${cat.id}`} className="inline-flex items-center gap-2 no-underline hover:underline">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: cat.fill }}
                      aria-hidden="true"
                    />
                    <span>
                      {cat.number} · {cat.name}
                    </span>
                  </Link>
                </h2>
                <ul className="mt-3 space-y-2 text-sm">
                  {list.map((tool) => (
                    <li key={tool.id}>
                      <Link
                        to={tool.route}
                        className="text-[#D4DCD7] no-underline transition-colors hover:text-[#3ED6A4]"
                      >
                        {tool.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-white/10 pt-6 text-xs text-[#9AA39E]">
          <p>© {new Date().getFullYear()} {siteConfig.brandName}. All tools run locally in your browser.</p>

          <p className="text-xs text-[#D4DCD7]">
            <span>Designed &amp; Built by </span>
            <a
              href={siteConfig.creatorUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${siteConfig.creatorName} portfolio (opens in new tab)`}
              className="th-creator-link font-editorial text-[15px] italic tracking-wide text-[#3ED6A4] hover:text-[#7CF0CA] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3ED6A4]"
            >
              <span aria-hidden="true" className="th-creator-link-pill bg-[#3ED6A4]/14" />
              <span className="th-creator-link-text relative">{siteConfig.creatorName}</span>
              <ArrowUpRight className="th-creator-link-arrow relative" strokeWidth={2} aria-hidden="true" />
            </a>
          </p>

          <p className="font-mono">No ads · No trackers · No uploads</p>
        </div>
      </div>
    </footer>
  );
}
