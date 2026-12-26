import { useState } from "react";
import { Link, NavLink } from "react-router";
import { Menu, Moon, Search, Sun, X } from "lucide-react";
import { categories } from "../../registry/index.js";
import { BrandLogo } from "../common/BrandLogo.jsx";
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
          className="inline-flex min-h-[40px] items-center no-underline"
          aria-label="ToolsRoom home"
        >
          <BrandLogo className="h-7 w-auto sm:h-8" />
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `inline-flex min-h-[38px] items-center rounded-[8px] px-3 py-1.5 text-sm font-medium no-underline transition-colors ${
                isActive ? "bg-surface-muted text-ink font-semibold" : "text-muted hover:text-ink"
              }`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/tools"
            className={({ isActive }) =>
              `inline-flex min-h-[38px] items-center rounded-[8px] px-3 py-1.5 text-sm font-medium no-underline transition-colors ${
                isActive ? "bg-[#191A1C] text-[#F4F0E7]" : "text-muted hover:text-ink"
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
                `inline-flex min-h-[38px] items-center gap-1.5 rounded-[8px] px-3 py-1.5 text-sm font-medium no-underline transition-colors ${
                  isActive ? "bg-surface-muted text-ink font-semibold" : "text-muted hover:text-ink"
                }`
              }
            >
              <span
                className="h-2 w-2 rounded-full border border-ink/40"
                style={{ backgroundColor: cat.fill }}
                aria-hidden="true"
              />
              {cat.name}
            </NavLink>
          ))}
          <NavLink
            to="/about"
            className={({ isActive }) =>
              `inline-flex min-h-[38px] items-center rounded-[8px] px-3 py-1.5 text-sm font-medium no-underline transition-colors ${
                isActive ? "bg-surface-muted text-ink font-semibold" : "text-muted hover:text-ink"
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
            className="inline-flex min-h-[40px] items-center gap-2 rounded-[10px] border border-ink bg-surface px-3 py-1.5 text-sm font-medium text-ink transition-colors hover:bg-surface-muted"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
            <span className="sr-only sm:not-sr-only">Search</span>
            <kbd
              aria-hidden="true"
              className="hidden rounded border border-line bg-surface-muted px-1.5 py-0.5 font-mono text-[11px] text-muted md:inline"
            >
              Ctrl+K
            </kbd>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-[10px] border border-line bg-surface text-ink transition-colors hover:border-ink"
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
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-[10px] border border-line bg-surface text-ink lg:hidden"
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
        <div className="border-t border-line bg-surface px-4 py-3 lg:hidden">
          <nav aria-label="Mobile navigation" className="grid gap-1">
            <Link
              to="/"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[44px] items-center rounded-[8px] px-3 text-sm font-medium text-ink no-underline hover:bg-surface-muted"
            >
              Home
            </Link>
            <Link
              to="/tools"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[44px] items-center rounded-[8px] px-3 text-sm font-medium text-ink no-underline hover:bg-surface-muted"
            >
              Explore Tools
            </Link>
            {categories.map((cat) => (
              <Link
                key={cat.id}
                to={`/category/${cat.id}`}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center gap-2 rounded-[8px] px-3 text-sm font-medium text-ink no-underline hover:bg-surface-muted"
              >
                <span
                  className="h-2.5 w-2.5 rounded-full border border-ink/40"
                  style={{ backgroundColor: cat.fill }}
                  aria-hidden="true"
                />
                {cat.name}
              </Link>
            ))}
            <Link
              to="/about"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[44px] items-center rounded-[8px] px-3 text-sm font-medium text-ink no-underline hover:bg-surface-muted"
            >
              About
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
