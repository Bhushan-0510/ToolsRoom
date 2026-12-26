import { Link } from "react-router";
import { activeTools, taskChips } from "../../registry/index.js";
import { siteConfig } from "../../site.config.js";

export function SiteFooter() {
  const tasks = taskChips.filter((t) => t.id !== "all");

  return (
    <footer className="mt-16 border-t-[1.5px] border-ink bg-[#14123A] text-[#F4F3FF]">
      <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-6">
          <div className="sm:col-span-2 lg:col-span-1">
            <Link to="/" className="font-display text-2xl font-extrabold text-white">
              {siteConfig.brandName}
            </Link>
            <p className="mt-2 text-sm text-[#B6B3DC]">{siteConfig.tagline}</p>
            <ul className="mt-4 flex flex-wrap gap-4 text-sm font-semibold lg:flex-col lg:gap-2">
              <li>
                <Link to="/about" className="text-[#F4F3FF] hover:text-marigold hover:underline">
                  About
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="text-[#F4F3FF] hover:text-marigold hover:underline">
                  Privacy
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-[#F4F3FF] hover:text-marigold hover:underline">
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
                <h2 className="font-display text-base font-bold text-marigold">{task.label}</h2>
                <ul className="mt-3 space-y-2.5 text-sm">
                  {list.map((tool) => (
                    <li key={tool.id}>
                      <Link
                        to={tool.route}
                        className="font-medium text-[#F4F3FF] transition-colors hover:text-mint hover:underline"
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

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#312D66] pt-6 text-xs text-[#B6B3DC]">
          <p>{siteConfig.brandName} — Every tool runs locally in your browser.</p>
          <p>No ads · No trackers · No uploads</p>
        </div>
      </div>
    </footer>
  );
}
