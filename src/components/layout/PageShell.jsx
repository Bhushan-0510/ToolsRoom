import { lazy, Suspense, useEffect, useState } from "react";
import { SiteHeader } from "./SiteHeader.jsx";
import { SiteFooter } from "./SiteFooter.jsx";
import { MobileBottomBar } from "./MobileBottomBar.jsx";
import { useFavorites } from "../../hooks/useFavorites.js";
import { useHydrated } from "../../hooks/useHydrated.js";

const CommandPalette = lazy(() =>
  import("../search/CommandPalette.jsx").then((m) => ({ default: m.CommandPalette }))
);

export function PageShell({ children }) {
  const [searchOpen, setSearchOpen] = useState(false);
  const { favorites } = useFavorites();
  const hydrated = useHydrated();

  useEffect(() => {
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
      <main id="main-content" className="flex-1 pb-20 md:pb-0">
        {children}
      </main>
      <SiteFooter />
      <MobileBottomBar
        onOpenSearch={() => setSearchOpen(true)}
        favoriteCount={hydrated ? favorites.length : 0}
      />
      {searchOpen && (
        <Suspense fallback={null}>
          <CommandPalette open={searchOpen} onClose={() => setSearchOpen(false)} />
        </Suspense>
      )}
    </div>
  );
}
