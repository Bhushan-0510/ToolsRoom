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
    <header className="sticky top-0 z-40 border-b border-line bg-bg/95">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link
          to="/"
          className="inline-flex min-h-[44px] items-center gap-2.5 font-display text-xl font-extrabold tracking-tight text-ink"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-[10px] border border-ink bg-[#111115] text-[#C8FF2E]">
            <Wrench className="h-4 w-4" aria-hidden="true" />
          </span>
          <span>{siteConfig.brandName}</span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `inline-flex min-h-[40px] items-center rounded-[10px] px-3 py-1.5 text-sm font-semibold transition-colors ${
                isActive ? "bg-surface-2 text-ink" : "text-muted hover:text-ink"
              }`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/tools"
            className={({ isActive }) =>
              `inline-flex min-h-[40px] items-center rounded-[10px] px-3 py-1.5 text-sm font-semibold transition-colors ${
                isActive ? "bg-primary text-white" : "text-muted hover:text-ink"
              }`
            }
          >
            Explore Tools
          </NavLink>
          {categories.map((cat) => (
            <NavLink
              key={cat.id}
              to={`/category/${cat.id}`}
              className={({ isActive }) =>
                `inline-flex min-h-[40px] items-center gap-2 rounded-[10px] px-3 py-1.5 text-sm font-semibold transition-colors ${
                  isActive ? "bg-surface-2 text-ink" : "text-muted hover:text-ink"
                }`
              }
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: cat.fill }}
                aria-hidden="true"
              />
              {cat.name}
            </NavLink>
          ))}
          <NavLink
            to="/about"
            className={({ isActive }) =>
              `inline-flex min-h-[40px] items-center rounded-[10px] px-3 py-1.5 text-sm font-semibold transition-colors ${
                isActive ? "bg-surface-2 text-ink" : "text-muted hover:text-ink"
              }`
            }
          >
            About
          </NavLink>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenSearch}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-[12px] border border-line bg-surface px-3.5 py-2 text-sm font-semibold text-muted transition-colors hover:border-ink hover:text-ink"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
            <span className="sr-only sm:not-sr-only">Search</span>
            <kbd
              aria-hidden="true"
              className="hidden rounded border border-line bg-surface-2 px-1.5 py-0.5 font-mono text-[11px] text-muted md:inline"
            >
              Ctrl+K
            </kbd>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[12px] border border-line bg-surface text-ink transition-colors hover:border-ink"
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
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[12px] border border-line bg-surface text-ink lg:hidden"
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
        <div className="border-t border-line bg-surface px-4 py-4 lg:hidden">
          <nav aria-label="Mobile navigation" className="grid gap-1">
            <Link
              to="/"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[44px] items-center rounded-[12px] px-3 font-semibold text-ink hover:bg-surface-2"
            >
              Home
            </Link>
            <Link
              to="/tools"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[44px] items-center rounded-[12px] px-3 font-semibold text-ink hover:bg-surface-2"
            >
              Explore Tools
            </Link>
            {categories.map((cat) => (
              <Link
                key={cat.id}
                to={`/category/${cat.id}`}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center gap-2.5 rounded-[12px] px-3 font-semibold text-ink hover:bg-surface-2"
              >
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: cat.fill }}
                  aria-hidden="true"
                />
                {cat.name}
              </Link>
            ))}
            <Link
              to="/about"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[44px] items-center rounded-[12px] px-3 font-semibold text-ink hover:bg-surface-2"
            >
              About
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
