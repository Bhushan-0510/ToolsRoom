import { Link } from "react-router";
import { categories, getToolsByCategory } from "../../registry/index.js";
import { siteConfig } from "../../site.config.js";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t-[1.5px] border-line bg-surface">
      <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-1">
            <Link to="/" className="font-display text-lg font-extrabold text-ink">
              {siteConfig.brandName}
            </Link>
            <p className="mt-2 text-sm text-muted">{siteConfig.tagline}</p>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link to="/about" className="text-muted hover:text-ink hover:underline">
                  About
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="text-muted hover:text-ink hover:underline">
                  Privacy
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-muted hover:text-ink hover:underline">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {categories.map((cat) => {
            const catTools = getToolsByCategory(cat.id);
            return (
              <div key={cat.id}>
                <h2 className="font-display text-sm font-bold uppercase tracking-wide text-ink">
                  <Link to={`/category/${cat.id}`} className="hover:underline">
                    {cat.name}
                  </Link>
                </h2>
                <ul className="mt-3 space-y-2 text-sm">
                  {catTools.map((tool) => (
                    <li key={tool.id}>
                      <Link
                        to={tool.route}
                        className="text-muted transition-colors hover:text-ink hover:underline"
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

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t-[1.5px] border-line pt-6 text-xs text-muted">
          <p>{siteConfig.brandName} — Client-side utilities. Your inputs never leave your browser.</p>
          <p className="font-mono">No ads · No trackers · No uploads</p>
        </div>
      </div>
    </footer>
  );
}
