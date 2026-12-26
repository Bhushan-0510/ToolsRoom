import { useState } from "react";
import { Link, NavLink } from "react-router";
import { Menu, Moon, Search, Sun, Wrench, X } from "lucide-react";
import { categories } from "../../registry/index.js";
import { siteConfig } from "../../site.config.js";
import { useTheme } from "../../hooks/useTheme.js";
import { useHydrated } from "../../hooks/useHydrated.js";

export function SiteHeader({ onOpenSearch }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const hydrated = useHydrated();

  const isDark = hydrated && theme === "dark";

  return (
    <header className="sticky top-0 z-40 border-b-[1.5px] border-line bg-bg/95 backdrop-blur-none">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link
          to="/"
          className="inline-flex min-h-[44px] items-center gap-2.5 font-display text-xl font-extrabold tracking-tight text-ink"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-[10px] border-[1.5px] border-ink bg-highlight text-[#17161D]">
            <Wrench className="h-5 w-5" aria-hidden="true" />
          </span>
          <span>{siteConfig.brandName}</span>
        </Link>

        <nav aria-label="Primary categories" className="hidden items-center gap-1 lg:flex">
          <NavLink
            to="/tools"
            className={({ isActive }) =>
              `inline-flex min-h-[44px] items-center rounded-[12px] px-3 py-2 text-sm font-semibold transition-colors ${
                isActive ? "bg-surface text-primary" : "text-muted hover:text-ink"
              }`
            }
          >
            All Tools
          </NavLink>
          {categories.map((cat) => (
            <NavLink
              key={cat.id}
              to={`/category/${cat.id}`}
              className={({ isActive }) =>
                `inline-flex min-h-[44px] items-center gap-2 rounded-[12px] px-3 py-2 text-sm font-semibold transition-colors ${
                  isActive ? "bg-surface text-ink" : "text-muted hover:text-ink"
                }`
              }
            >
              <span
                className="h-2.5 w-2.5 rounded-full border border-ink"
                style={{ backgroundColor: cat.fill }}
                aria-hidden="true"
              />
              {cat.name}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenSearch}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-[12px] border-[1.5px] border-line bg-surface px-3.5 py-2 text-sm font-semibold text-muted transition-colors hover:border-ink hover:text-ink"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
            <span className="sr-only sm:not-sr-only">Search</span>
            <kbd
              aria-hidden="true"
              className="hidden rounded border border-line bg-bg px-1.5 py-0.5 font-mono text-xs text-muted md:inline"
            >
              Ctrl+K
            </kbd>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[12px] border-[1.5px] border-line bg-surface text-ink transition-colors hover:border-ink"
          >
            {isDark ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[12px] border-[1.5px] border-line bg-surface text-ink lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t-[1.5px] border-line bg-surface px-4 py-4 lg:hidden">
          <nav aria-label="Mobile navigation" className="grid gap-1">
            <Link
              to="/tools"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[44px] items-center rounded-[12px] px-3 font-semibold text-ink hover:bg-bg"
            >
              All Tools
            </Link>
            {categories.map((cat) => (
              <Link
                key={cat.id}
                to={`/category/${cat.id}`}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center gap-2.5 rounded-[12px] px-3 font-semibold text-ink hover:bg-bg"
              >
                <span
                  className="h-3 w-3 rounded-full border border-ink"
                  style={{ backgroundColor: cat.fill }}
                  aria-hidden="true"
                />
                {cat.name}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
