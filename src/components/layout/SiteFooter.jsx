import { Link } from "react-router";
import { categories, getToolsByCategory } from "../../registry/index.js";
import { siteConfig } from "../../site.config.js";
import { BrandLogo } from "../common/BrandLogo.jsx";

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-ink bg-[#191A1C] text-[#F4F0E7]">
      <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6">
        <div className="mb-12 border-b border-[#2F3136] pb-10">
          <p className="font-display text-3xl font-bold tracking-tight text-[#F4F0E7] sm:text-5xl">
            Built for the <span className="font-editorial font-normal text-[#F3CF4D]">things</span> you do every day.
          </p>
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
            <p className="mt-2.5 text-sm leading-relaxed text-[#A7A39A]">
              {siteConfig.tagline}
            </p>
            <ul className="mt-4 flex flex-wrap gap-4 text-sm font-medium lg:flex-col lg:gap-2">
              <li>
                <Link to="/about" className="text-[#F4F0E7] no-underline hover:text-[#F3CF4D]">
                  About
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="text-[#F4F0E7] no-underline hover:text-[#F3CF4D]">
                  Privacy
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-[#F4F0E7] no-underline hover:text-[#F3CF4D]">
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
                <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#F3CF4D]">
                  <Link to={`/category/${cat.id}`} className="no-underline hover:underline">
                    {cat.number} · {cat.name}
                  </Link>
                </h2>
                <ul className="mt-3 space-y-2 text-sm">
                  {list.map((tool) => (
                    <li key={tool.id}>
                      <Link
                        to={tool.route}
                        className="text-[#E5E0D5] no-underline transition-colors hover:text-[#A9D2BD]"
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

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[#2F3136] pt-6 text-xs text-[#A7A39A]">
          <p>© {new Date().getFullYear()} {siteConfig.brandName}. All tools run locally in your browser.</p>
          <p className="font-mono">No ads · No trackers · No uploads</p>
        </div>
      </div>
    </footer>
  );
}
