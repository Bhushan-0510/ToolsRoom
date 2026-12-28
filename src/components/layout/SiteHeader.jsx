import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router";
import { Menu, Moon, Search, Sun, X } from "lucide-react";
import { AnimatePresence, LayoutGroup, m } from "motion/react";
import { categories } from "../../registry/index.js";
import { BrandLogo } from "../common/BrandLogo.jsx";
import { useTheme } from "../../hooks/useTheme.js";
import { useHydrated } from "../../hooks/useHydrated.js";

export function SiteHeader({ onOpenSearch }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchUnrolled, setSearchUnrolled] = useState(false);
  const [headerQuery, setHeaderQuery] = useState("");
  const searchInputRef = useRef(null);
  const { theme, toggleTheme } = useTheme();
  const hydrated = useHydrated();
  const location = useLocation();
  const navigate = useNavigate();

  const isDark = hydrated && theme === "dark";

  useEffect(() => {
    if (searchUnrolled) {
      const t = setTimeout(() => searchInputRef.current?.focus(), 60);
      return () => clearTimeout(t);
    }
  }, [searchUnrolled]);

  const handleHeaderSearchSubmit = (e) => {
    e.preventDefault();
    const q = headerQuery.trim();
    setSearchUnrolled(false);
    setHeaderQuery("");
    if (q) {
      navigate(`/tools?q=${encodeURIComponent(q)}`);
    } else {
      onOpenSearch();
    }
  };

  const navItems = [
    { to: "/", label: "Home", end: true },
    { to: "/tools", label: "Explore Tools" },
    ...categories.map((cat) => ({ to: `/category/${cat.id}`, label: cat.name, dot: cat.fill })),
    { to: "/about", label: "About" },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/96">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          to="/"
          className="inline-flex h-10 shrink-0 items-center no-underline"
          aria-label="ToolsRoom home"
        >
          <BrandLogo className="h-7 w-auto" />
        </Link>

        <LayoutGroup id="primary-nav">
          <nav
            aria-label="Primary"
            className="hidden items-center gap-1 rounded-[11px] border border-line bg-surface-muted/75 p-1 lg:flex"
          >
            {navItems.map((item) => {
              const isActive = item.end
                ? location.pathname === item.to
                : location.pathname === item.to || location.pathname.startsWith(`${item.to}/`);
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={`relative inline-flex h-8 items-center gap-1.5 rounded-[8px] px-3 text-sm no-underline transition-colors duration-200 ${
                    isActive ? "font-semibold text-ink" : "font-medium text-muted hover:text-ink"
                  }`}
                >
                  {isActive && (
                    <m.span
                      layoutId="header-nav-pill"
                      transition={{
                        type: "spring",
                        stiffness: 175,
                        damping: 23,
                        mass: 1.0,
                      }}
                      aria-hidden="true"
                      className="absolute inset-0 rounded-[8px] border border-line-strong bg-surface shadow-[0_2px_8px_rgba(37,39,34,0.07)] dark:shadow-[0_2px_10px_rgba(0,0,0,0.45)]"
                    />
                  )}
                  {item.dot && (
                    <span
                      className="relative z-10 h-2 w-2 rounded-full border border-ink/30"
                      style={{ backgroundColor: item.dot }}
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </NavLink>
              );
            })}
          </nav>
        </LayoutGroup>

        <div className="flex items-center gap-2">
          {/* Continuous Search Unroll (desktop inline unroll; mobile/Ctrl+K opens CommandPalette) */}
          <div className="hidden items-center sm:flex">
            {searchUnrolled ? (
              <m.form
                key="search-form"
                onSubmit={handleHeaderSearchSubmit}
                initial={{ opacity: 0.4, scaleX: 0.55 }}
                animate={{ opacity: 1, scaleX: 1 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: "right center" }}
                className="flex h-9 items-center gap-1.5 rounded-[10px] border border-line-strong bg-surface pl-2.5 pr-1 shadow-xs"
              >
                <Search className="h-4 w-4 shrink-0 text-muted" strokeWidth={1.5} aria-hidden="true" />
                <label htmlFor="header-unroll-search" className="sr-only">
                  Search tools
                </label>
                <input
                  id="header-unroll-search"
                  ref={searchInputRef}
                  type="search"
                  value={headerQuery}
                  onChange={(e) => setHeaderQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Escape") {
                      setSearchUnrolled(false);
                      setHeaderQuery("");
                    }
                  }}
                  placeholder="Search tools…"
                  className="w-48 bg-transparent text-sm text-ink placeholder:text-subtle focus:outline-none md:w-56"
                />
                <button
                  type="button"
                  onClick={() => {
                    setSearchUnrolled(false);
                    setHeaderQuery("");
                  }}
                  aria-label="Close search"
                  className="th-btn inline-flex h-7 w-7 items-center justify-center rounded-[6px] text-muted hover:bg-surface-muted hover:text-ink"
                >
                  <X className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                </button>
              </m.form>
            ) : (
              <button
                type="button"
                onClick={() => setSearchUnrolled(true)}
                className="th-btn inline-flex h-9 items-center gap-2 rounded-[10px] border border-line-strong bg-surface px-3 text-sm font-medium text-ink hover:border-primary/50 hover:bg-surface-muted"
              >
                <Search className="h-4 w-4 text-muted" strokeWidth={1.5} aria-hidden="true" />
                <span>Search</span>
                <kbd
                  aria-hidden="true"
                  className="hidden rounded-[4px] border border-line bg-surface-muted px-1.5 py-0.5 font-mono text-[11px] font-normal text-muted md:inline"
                >
                  Ctrl+K
                </kbd>
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search tools"
            className="th-btn inline-flex h-9 w-9 items-center justify-center rounded-[8px] border border-line bg-surface text-ink hover:border-line-strong sm:hidden"
          >
            <Search className="h-4 w-4 text-muted" strokeWidth={1.5} aria-hidden="true" />
          </button>

          {/* Theme toggle with squash-and-stretch, icon morph + water-wave view transition origin */}
          <m.button
            type="button"
            data-theme-toggle="true"
            onClick={(e) => toggleTheme(e)}
            whileTap={{ scaleX: 1.18, scaleY: 0.82 }}
            transition={{ type: "spring", stiffness: 460, damping: 20 }}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className="th-btn inline-flex h-9 w-9 items-center justify-center rounded-[10px] border border-line-strong bg-surface text-ink hover:border-primary hover:text-primary"
          >
            <AnimatePresence mode="wait" initial={false}>
              {isDark ? (
                <m.span
                  key="sun"
                  initial={{ opacity: 0, rotate: -60, scale: 0.7 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 60, scale: 0.7 }}
                  transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
                  className="inline-flex"
                >
                  <Sun className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                </m.span>
              ) : (
                <m.span
                  key="moon"
                  initial={{ opacity: 0, rotate: 60, scale: 0.7 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: -60, scale: 0.7 }}
                  transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
                  className="inline-flex"
                >
                  <Moon className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                </m.span>
              )}
            </AnimatePresence>
          </m.button>

          {/* Mobile menu button with Menu <-> X morph */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="th-btn inline-flex h-9 w-9 items-center justify-center rounded-[10px] border border-line bg-surface text-ink hover:border-line-strong lg:hidden"
          >
            <AnimatePresence mode="wait" initial={false}>
              {mobileOpen ? (
                <m.span
                  key="close"
                  initial={{ opacity: 0, rotate: -45, scale: 0.8 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 45, scale: 0.8 }}
                  transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
                  className="inline-flex"
                >
                  <X className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                </m.span>
              ) : (
                <m.span
                  key="menu"
                  initial={{ opacity: 0, rotate: 45, scale: 0.8 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: -45, scale: 0.8 }}
                  transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
                  className="inline-flex"
                >
                  <Menu className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                </m.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>

      {/* Menu from button */}
      <AnimatePresence>
        {mobileOpen && (
          <m.div
            initial={{ opacity: 0, scale: 0.95, y: -6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -6 }}
            transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
            style={{ transformOrigin: "top right" }}
            className="border-t border-line bg-surface px-4 py-3 shadow-md lg:hidden"
          >
            <nav aria-label="Mobile" className="grid gap-1">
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
                  className="flex min-h-[44px] items-center gap-2.5 rounded-[8px] px-3 text-sm font-medium text-ink no-underline hover:bg-surface-muted"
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
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}
