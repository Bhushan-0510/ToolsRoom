import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigationType, useOutlet } from "react-router";
import { AnimatePresence, m } from "motion/react";
import { SiteHeader } from "./SiteHeader.jsx";
import { SiteFooter } from "./SiteFooter.jsx";
import { MobileBottomBar } from "./MobileBottomBar.jsx";
import { CommandPalette } from "../search/CommandPalette.jsx";
import { useFavorites } from "../../hooks/useFavorites.js";
import { useHydrated } from "../../hooks/useHydrated.js";
import {
  getActiveLenis,
  refreshScrollEngine,
  useSmoothScroll,
} from "../../hooks/useSmoothScroll.js";
import { categories } from "../../registry/index.js";

function getRouteRank(pathname) {
  if (pathname === "/") return 0;
  if (pathname === "/tools") return 1;
  const catIdx = categories.findIndex((c) => pathname === `/category/${c.id}`);
  if (catIdx !== -1) return 2 + catIdx;
  if (pathname.startsWith("/tools/")) return 10;
  if (pathname === "/about") return 20;
  if (pathname === "/privacy") return 21;
  if (pathname === "/contact") return 22;
  return 30;
}

/**
 * Persistent application shell rendered once in root.jsx so SiteHeader (gliding
 * nav pill), SiteFooter, CommandPalette, and Lenis persist across routes while
 * outgoing/incoming routes transition smoothly.
 */
export function AppChrome() {
  const [searchOpen, setSearchOpen] = useState(false);
  const { favorites } = useFavorites();
  const hydrated = useHydrated();
  const location = useLocation();
  const navigationType = useNavigationType();
  const outlet = useOutlet();
  const prevRankRef = useRef(getRouteRank(location.pathname));
  const prevPathRef = useRef(location.pathname);
  const [direction, setDirection] = useState(1);

  useSmoothScroll();

  useEffect(() => {
    // Skip expensive ScrollTrigger.refresh() on initial homepage mount; only run on route navigation.
    if (prevPathRef.current === location.pathname) {
      return undefined;
    }
    prevPathRef.current = location.pathname;

    const nextRank = getRouteRank(location.pathname);
    if (nextRank !== prevRankRef.current) {
      setDirection(nextRank > prevRankRef.current ? 1 : -1);
      prevRankRef.current = nextRank;
    }

    if (navigationType !== "POP") {
      const lenis = getActiveLenis();
      if (lenis) {
        lenis.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo(0, 0);
      }
    }

    const timer = setTimeout(() => {
      refreshScrollEngine();
      window.dispatchEvent(new CustomEvent("th:route-settled"));
    }, 620);
    return () => clearTimeout(timer);
  }, [location.pathname, navigationType]);

  useEffect(() => {
    if (window.__thPreSearchHandler) {
      window.removeEventListener("keydown", window.__thPreSearchHandler, true);
      window.__thPreSearchHandler = null;
    }
    if (window.__thPendingSearch) {
      window.__thPendingSearch = false;
      queueMicrotask(() => setSearchOpen(true));
    }

    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
        return;
      }
      if (
        e.key === "/" &&
        !e.ctrlKey &&
        !e.metaKey &&
        !e.altKey &&
        !/^(INPUT|TEXTAREA|SELECT)$/i.test(document.activeElement?.tagName || "") &&
        !document.activeElement?.isContentEditable
      ) {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader onOpenSearch={() => setSearchOpen(true)} />
      <main
        id="main-content"
        className="relative z-10 flex-1 overflow-x-clip rounded-b-[32px] bg-bg pb-24 shadow-[0_28px_64px_rgba(12,18,16,0.18)] dark:shadow-[0_28px_64px_rgba(0,0,0,0.55)] md:pb-20"
      >
        <AnimatePresence mode="wait" initial={false} custom={direction}>
          <m.div
            key={location.pathname}
            custom={direction}
            className="w-full"
            variants={{
              initial: (dir) => ({ opacity: 0, x: dir * 28 }),
              animate: {
                opacity: 1,
                x: 0,
                transition: { duration: 0.52, ease: [0.22, 1, 0.36, 1] },
              },
              exit: (dir) => ({
                opacity: 0,
                x: dir * -24,
                transition: { duration: 0.26, ease: [0.4, 0, 0.2, 1] },
              }),
            }}
            initial="initial"
            animate="animate"
            exit="exit"
            onAnimationComplete={(def) => {
              if (def === "animate") {
                refreshScrollEngine();
                window.dispatchEvent(new CustomEvent("th:route-settled"));
              }
            }}
          >
            {outlet}
          </m.div>
        </AnimatePresence>
      </main>
      <SiteFooter />
      <MobileBottomBar
        onOpenSearch={() => setSearchOpen(true)}
        favoriteCount={hydrated ? favorites.length : 0}
      />
      {searchOpen && (
        <CommandPalette open={searchOpen} onClose={() => setSearchOpen(false)} />
      )}
    </div>
  );
}

/**
 * Lightweight route content wrapper retained for route compatibility; persistent
 * header/footer/scroll chrome now lives in AppChrome inside root.jsx.
 */
export function PageShell({ children }) {
  return <>{children}</>;
}
