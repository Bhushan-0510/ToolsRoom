import { Bookmark, Home, Search } from "lucide-react";
import { Link, useLocation } from "react-router";

export function MobileBottomBar({ onOpenSearch, favoriteCount = 0 }) {
  const location = useLocation();
  const isHome = location.pathname === "/";
  const isFavorites = location.pathname === "/tools" && location.search.includes("favorites=1");

  return (
    <nav
      aria-label="Mobile quick actions"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-surface/95 px-4 py-1.5 md:hidden"
    >
      <div className="mx-auto flex max-w-md items-center justify-around gap-2">
        <Link
          to="/"
          className={`flex min-h-[44px] flex-1 flex-col items-center justify-center rounded-[10px] px-3 py-1 text-xs font-medium no-underline ${
            isHome ? "bg-primary text-surface dark:text-[#0A0E0D]" : "text-muted hover:text-ink"
          }`}
        >
          <Home className="h-4 w-4" aria-hidden="true" />
          <span>Home</span>
        </Link>

        <button
          type="button"
          onClick={onOpenSearch}
          className="flex min-h-[44px] flex-1 flex-col items-center justify-center rounded-[10px] px-3 py-1 text-xs font-medium text-muted hover:text-ink"
        >
          <Search className="h-4 w-4" aria-hidden="true" />
          <span>Search</span>
        </button>

        <Link
          to="/tools?favorites=1"
          className={`flex min-h-[44px] flex-1 flex-col items-center justify-center rounded-[10px] px-3 py-1 text-xs font-medium no-underline ${
            isFavorites ? "bg-primary text-surface dark:text-[#0A0E0D]" : "text-muted hover:text-ink"
          }`}
        >
          <Bookmark className="h-4 w-4" aria-hidden="true" />
          <span>Saved{favoriteCount > 0 ? ` (${favoriteCount})` : ""}</span>
        </Link>
      </div>
    </nav>
  );
}
