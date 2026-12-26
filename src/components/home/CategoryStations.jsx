import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";
import { categories, getToolsByCategory } from "../../registry/index.js";
import { ToolIcon } from "../../registry/icons.js";
import { ToolCard } from "../cards/ToolCard.jsx";

export function CategoryStations({ isFavorite, onToggleFavorite }) {
  return (
    <section
      aria-labelledby="stations-heading"
      className="mx-auto max-w-[1200px] space-y-10 px-4 py-10 sm:px-6"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <div>
          <h2 id="stations-heading" className="font-display text-2xl font-extrabold sm:text-3xl">
            Explore by category
          </h2>
          <p className="mt-1 text-sm text-muted">
            Four specialized stations, each built for its own craft.
          </p>
        </div>
        <Link to="/tools" className="text-sm font-semibold text-primary hover:underline">
          View all tools
        </Link>
      </div>

      {categories.map((cat) => {
        const tools = getToolsByCategory(cat.id);
        if (tools.length === 0) return null;

        if (cat.station === "terminal") {
          return (
            <div
              key={cat.id}
              className="studio-shadow min-w-0 overflow-hidden rounded-[22px] border border-[#2C2C3A] bg-[#111115] p-5 text-[#FAF8F3] sm:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#262632] pb-5">
                <div className="flex items-center gap-3.5">
                  <span
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] border border-[#2C2C3A]"
                    style={{ backgroundColor: cat.fill, color: cat.textOnFill }}
                  >
                    <ToolIcon name={cat.icon} className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2.5">
                      <h3 className="font-mono text-xl font-bold text-[#FAF8F3]">{cat.name}</h3>
                      <span className="rounded-full bg-[#22222E] px-2.5 py-0.5 font-mono text-xs text-[#DDD6FE]">
                        {tools.length} tools
                      </span>
                    </div>
                    <p className="text-sm text-[#A6A3B8]">{cat.description}</p>
                  </div>
                </div>
                <Link
                  to={`/category/${cat.id}`}
                  className="inline-flex items-center gap-1.5 font-mono text-sm font-semibold text-[#DDD6FE] hover:text-white hover:underline"
                >
                  Open {cat.name}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {tools.map((tool) => (
                  <ToolCard
                    key={tool.id}
                    tool={tool}
                    darkStation
                    isFavorite={isFavorite(tool.id)}
                    onToggleFavorite={onToggleFavorite}
                  />
                ))}
              </div>
            </div>
          );
        }

        if (cat.station === "receipt") {
          return (
            <div
              key={cat.id}
              className="studio-shadow min-w-0 overflow-hidden rounded-[22px] border border-line bg-surface p-5 sm:p-8"
            >
              <div className="receipt-tape -mx-5 -mt-5 mb-6 h-3 sm:-mx-8 sm:-mt-8" aria-hidden="true" />
              <div className="flex flex-wrap items-center justify-between gap-4 pb-5">
                <div className="flex items-center gap-3.5">
                  <span
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] border border-ink"
                    style={{ backgroundColor: cat.fill, color: cat.textOnFill }}
                  >
                    <ToolIcon name={cat.icon} className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2.5">
                      <h3 className="font-display text-2xl font-extrabold">{cat.name}</h3>
                      <span className="rounded-full border border-line bg-surface-2 px-2.5 py-0.5 text-xs font-semibold text-muted">
                        {tools.length} tools
                      </span>
                    </div>
                    <p className="text-sm text-muted">{cat.description}</p>
                  </div>
                </div>
                <Link
                  to={`/category/${cat.id}`}
                  className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
                >
                  All {cat.name}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {tools.map((tool) => (
                  <ToolCard
                    key={tool.id}
                    tool={tool}
                    isFavorite={isFavorite(tool.id)}
                    onToggleFavorite={onToggleFavorite}
                  />
                ))}
              </div>
            </div>
          );
        }

        if (cat.station === "editorial") {
          return (
            <div
              key={cat.id}
              className="studio-shadow relative min-w-0 overflow-hidden rounded-[22px] border border-line bg-surface p-5 sm:p-8"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-6 right-4 select-none font-display text-[7rem] font-extrabold leading-none opacity-10"
                style={{ color: cat.fill }}
              >
                Aa
              </span>
              <div className="relative flex flex-wrap items-center justify-between gap-4 border-b border-line pb-5">
                <div className="flex items-center gap-3.5">
                  <span
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] border border-ink"
                    style={{ backgroundColor: cat.fill, color: cat.textOnFill }}
                  >
                    <ToolIcon name={cat.icon} className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2.5">
                      <h3 className="font-display text-2xl font-extrabold">{cat.name}</h3>
                      <span className="rounded-full border border-line bg-surface-2 px-2.5 py-0.5 text-xs font-semibold text-muted">
                        {tools.length} tools
                      </span>
                    </div>
                    <p className="text-sm text-muted">{cat.description}</p>
                  </div>
                </div>
                <Link
                  to={`/category/${cat.id}`}
                  className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
                >
                  All {cat.name}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
              <div className="relative mt-6 grid gap-4 sm:grid-cols-2">
                {tools.map((tool) => (
                  <ToolCard
                    key={tool.id}
                    tool={tool}
                    isFavorite={isFavorite(tool.id)}
                    onToggleFavorite={onToggleFavorite}
                  />
                ))}
              </div>
            </div>
          );
        }

        // sticker station
        return (
          <div
            key={cat.id}
            className="studio-shadow min-w-0 overflow-hidden rounded-[22px] border border-line bg-surface p-5 sm:p-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 pb-5">
              <div className="flex items-center gap-3.5">
                <span
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] border border-ink"
                  style={{ backgroundColor: cat.fill, color: cat.textOnFill }}
                >
                  <ToolIcon name={cat.icon} className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <div className="flex items-center gap-2.5">
                    <h3 className="font-display text-2xl font-extrabold">{cat.name}</h3>
                    <span className="rounded-full border border-line bg-surface-2 px-2.5 py-0.5 text-xs font-semibold text-muted">
                      {tools.length} tools
                    </span>
                  </div>
                  <p className="text-sm text-muted">{cat.description}</p>
                </div>
              </div>
              <Link
                to={`/category/${cat.id}`}
                className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
              >
                All {cat.name}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {tools.map((tool, i) => (
                <ToolCard
                  key={tool.id}
                  tool={tool}
                  isFavorite={isFavorite(tool.id)}
                  onToggleFavorite={onToggleFavorite}
                  className={
                    i % 2 === 0
                      ? "md:-rotate-1 md:hover:rotate-0"
                      : "md:rotate-1 md:hover:rotate-0"
                  }
                />
              ))}
            </div>
          </div>
        );
      })}
    </section>
  );
}
