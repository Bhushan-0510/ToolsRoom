import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { categories, getToolsByCategory } from "../../registry/index.js";
import { ToolIcon } from "../../registry/icons.js";
import { ToolCard } from "../cards/ToolCard.jsx";

function CategoryGraphic({ categoryId }) {
  if (categoryId === "calculators") {
    return (
      <span className="font-display text-4xl font-bold leading-none opacity-80 sm:text-5xl" aria-hidden="true">
        % ÷ ×
      </span>
    );
  }
  if (categoryId === "developer") {
    return (
      <span className="font-mono text-4xl font-bold leading-none opacity-80 sm:text-5xl" aria-hidden="true">
        {"{ }"}
      </span>
    );
  }
  if (categoryId === "text") {
    return (
      <span className="font-editorial text-5xl leading-none opacity-80 sm:text-6xl" aria-hidden="true">
        Aa
      </span>
    );
  }
  return (
    <span className="font-mono text-4xl font-bold leading-none opacity-80 sm:text-5xl" aria-hidden="true">
      ▣ ◷
    </span>
  );
}

export function CategoryStations({ isFavorite, onToggleFavorite }) {
  return (
    <section
      aria-labelledby="categories-heading"
      className="mx-auto max-w-[1200px] space-y-10 px-4 py-12 sm:px-6"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-line pb-4">
        <div>
          <h2 id="categories-heading" className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
            Four workshops
          </h2>
          <p className="mt-1 text-sm text-muted">
            Each category has its own craft and visual rhythm.
          </p>
        </div>
        <Link
          to="/tools"
          className="inline-flex items-center gap-1 text-sm font-semibold text-ink no-underline hover:opacity-75"
        >
          Explore all tools
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      {categories.map((cat) => {
        const tools = getToolsByCategory(cat.id);
        if (tools.length === 0) return null;

        return (
          <div
            key={cat.id}
            className="studio-shadow overflow-hidden rounded-[14px] border border-ink bg-surface"
          >
            {/* Category Header Band */}
            <div
              className="flex flex-wrap items-center justify-between gap-4 border-b border-ink px-5 py-5 sm:px-6"
              style={{ backgroundColor: cat.fill, color: cat.textOnFill }}
            >
              <div className="flex items-center gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border border-ink bg-white text-[#191A1C]">
                  <ToolIcon name={cat.icon} className="h-5 w-5" />
                </span>
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-xs font-bold">
                      {cat.number} · {cat.verb}
                    </span>
                    <span className="rounded-full border border-current/25 px-2 py-0.5 font-mono text-[11px] font-semibold">
                      {tools.length} {tools.length === 1 ? "tool" : "tools"}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl font-bold tracking-tight">
                    {cat.name}
                  </h3>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <div className="hidden sm:block">
                  <CategoryGraphic categoryId={cat.id} />
                </div>
                <Link
                  to={`/category/${cat.id}`}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[10px] border border-ink bg-white px-3.5 py-1.5 text-sm font-bold text-[#191A1C] no-underline transition-transform hover:-translate-y-0.5"
                >
                  View all
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Category Tools Grid */}
            <div className="p-5 sm:p-6">
              <p className="mb-4 text-sm text-muted">{cat.description}</p>
              <div
                className={`grid gap-4 ${
                  tools.length === 2
                    ? "sm:grid-cols-2"
                    : "sm:grid-cols-2 lg:grid-cols-3"
                }`}
              >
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
          </div>
        );
      })}
    </section>
  );
}
