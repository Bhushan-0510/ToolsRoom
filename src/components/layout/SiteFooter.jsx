import { Link } from "react-router";
import { Wrench } from "lucide-react";
import { activeTools, taskChips } from "../../registry/index.js";
import { siteConfig } from "../../site.config.js";

export function SiteFooter() {
  const tasks = taskChips.filter((t) => t.id !== "all");

  return (
    <footer className="mt-20 border-t border-[#262632] bg-[#111115] text-[#FAF8F3]">
      <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-6">
          <div className="sm:col-span-2 lg:col-span-1">
            <Link to="/" className="inline-flex items-center gap-2 font-display text-xl font-extrabold text-white">
              <span className="flex h-8 w-8 items-center justify-center rounded-[8px] bg-[#C8FF2E] text-[#111115]">
                <Wrench className="h-4 w-4" aria-hidden="true" />
              </span>
              <span>{siteConfig.brandName}</span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-[#A6A3B8]">
              {siteConfig.tagline}
            </p>
            <ul className="mt-5 flex flex-wrap gap-4 text-sm font-semibold lg:flex-col lg:gap-2">
              <li>
                <Link to="/about" className="text-[#FAF8F3] hover:text-[#C8FF2E] hover:underline">
                  About
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="text-[#FAF8F3] hover:text-[#C8FF2E] hover:underline">
                  Privacy
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-[#FAF8F3] hover:text-[#C8FF2E] hover:underline">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {tasks.map((task) => {
            const list = activeTools.filter((t) => t.taskGroup === task.id);
            if (list.length === 0) return null;
            return (
              <div key={task.id}>
                <h2 className="font-display text-sm font-bold text-[#C8FF2E]">{task.label}</h2>
                <ul className="mt-3 space-y-2.5 text-sm">
                  {list.map((tool) => (
                    <li key={tool.id}>
                      <Link
                        to={tool.route}
                        className="font-medium text-[#E5E2F0] transition-colors hover:text-[#34D399] hover:underline"
                      >
                        {tool.action}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[#262632] pt-6 text-xs text-[#A6A3B8]">
          <p>© {new Date().getFullYear()} {siteConfig.brandName}. Local-first browser utilities.</p>
          <p className="font-mono">Zero ads · Zero trackers · Zero uploads</p>
        </div>
      </div>
    </footer>
  );
}
