import { Link } from "react-router";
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
        <h2 id="stations-heading" className="font-display text-2xl font-extrabold sm:text-3xl">
          Browse by station
        </h2>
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
              className="min-w-0 overflow-hidden rounded-[20px] border-[1.5px] border-[#312D66] bg-[#14123A] p-5 text-[#F4F3FF] sm:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#312D66] pb-4">
                <div className="flex items-center gap-3">
                  <span
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border-[1.5px] border-[#14123A] text-[#14123A]"
                    style={{ backgroundColor: cat.fill }}
                  >
                    <ToolIcon name={cat.icon} className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-mono text-xl font-bold" style={{ color: cat.fill }}>
                      {cat.name}
                    </h3>
                    <p className="text-sm text-[#B6B3DC]">{cat.description}</p>
                  </div>
                </div>
                <Link
                  to={`/category/${cat.id}`}
                  className="font-mono text-sm font-semibold underline"
                  style={{ color: cat.fill }}
                >
                  Open {cat.name}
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
              className="min-w-0 overflow-hidden rounded-[20px] border-[1.5px] border-line bg-surface p-5 sm:p-8"
            >
              <div className="receipt-tape -mx-5 -mt-5 mb-6 h-3 sm:-mx-8 sm:-mt-8" aria-hidden="true" />
              <div className="flex flex-wrap items-center justify-between gap-4 pb-4">
                <div className="flex items-center gap-3">
                  <span
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border-[1.5px] border-ink text-[#14123A]"
                    style={{ backgroundColor: cat.fill }}
                  >
                    <ToolIcon name={cat.icon} className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-2xl font-extrabold">{cat.name}</h3>
                    <p className="text-sm text-muted">{cat.description}</p>
                  </div>
                </div>
                <Link
                  to={`/category/${cat.id}`}
                  className="text-sm font-semibold text-primary hover:underline"
                >
                  All {cat.name}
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
              className="relative min-w-0 overflow-hidden rounded-[20px] border-[1.5px] border-line bg-surface p-5 sm:p-8"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-6 right-4 select-none font-display text-[7rem] font-extrabold leading-none opacity-10"
              >
                Aa
              </span>
              <div className="relative flex flex-wrap items-center justify-between gap-4 border-b-[1.5px] border-line pb-4">
                <div className="flex items-center gap-3">
                  <span
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border-[1.5px] border-ink text-[#14123A]"
                    style={{ backgroundColor: cat.fill }}
                  >
                    <ToolIcon name={cat.icon} className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-2xl font-extrabold">{cat.name}</h3>
                    <p className="text-sm text-muted">{cat.description}</p>
                  </div>
                </div>
                <Link
                  to={`/category/${cat.id}`}
                  className="text-sm font-semibold text-primary hover:underline"
                >
                  All {cat.name}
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
            className="min-w-0 overflow-hidden rounded-[20px] border-[1.5px] border-line bg-surface p-5 sm:p-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4">
              <div className="flex items-center gap-3">
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border-[1.5px] border-ink text-[#14123A]"
                  style={{ backgroundColor: cat.fill }}
                >
                  <ToolIcon name={cat.icon} className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <h3 className="font-display text-2xl font-extrabold">{cat.name}</h3>
                  <p className="text-sm text-muted">{cat.description}</p>
                </div>
              </div>
              <Link
                to={`/category/${cat.id}`}
                className="text-sm font-semibold text-primary hover:underline"
              >
                All {cat.name}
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
