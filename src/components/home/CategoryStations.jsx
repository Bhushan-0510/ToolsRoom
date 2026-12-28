import { useRef, useState } from "react";
import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { AnimatePresence, m } from "motion/react";
import { categories, getToolsByCategory } from "../../registry/index.js";
import { ToolIcon } from "../../registry/icons.js";
import { ToolCard } from "../cards/ToolCard.jsx";

function CategoryGraphic({ categoryId }) {
  if (categoryId === "calculators") {
    return (
      <span className="font-display text-5xl font-bold leading-none opacity-85 sm:text-6xl" aria-hidden="true">
        % ÷ ×
      </span>
    );
  }
  if (categoryId === "developer") {
    return (
      <span className="font-mono text-5xl font-bold leading-none opacity-85 sm:text-6xl" aria-hidden="true">
        {"{ }"}
      </span>
    );
  }
  if (categoryId === "text") {
    return (
      <span className="font-editorial text-6xl leading-none opacity-85 sm:text-7xl" aria-hidden="true">
        Aa
      </span>
    );
  }
  return (
    <span className="font-mono text-5xl font-bold leading-none opacity-85 sm:text-6xl" aria-hidden="true">
      ▣ ◷
    </span>
  );
}

export function CategoryStations({ isFavorite, onToggleFavorite }) {
  const [activeId, setActiveId] = useState(categories[0].id);
  const [slideDir, setSlideDir] = useState(1);
  const prevIdxRef = useRef(0);

  const activeCat = categories.find((c) => c.id === activeId) || categories[0];
  const activeCatTools = getToolsByCategory(activeCat.id);

  const handleSelectCategory = (id, idx) => {
    if (id === activeId) return;
    setSlideDir(idx > prevIdxRef.current ? 1 : -1);
    prevIdxRef.current = idx;
    setActiveId(id);
  };

  return (
    <section
      aria-labelledby="categories-heading"
      className="th-reveal-section mx-auto max-w-[1200px] space-y-6 px-4 py-14 sm:px-6"
    >
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-4">
        <div>
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-muted">
            Workshop Switcher
          </span>
          <h2 id="categories-heading" className="mt-1 font-display text-2xl font-bold tracking-tight sm:text-3xl">
            Four focused workshops
          </h2>
        </div>
        <Link
          to="/tools"
          className="inline-flex items-center gap-1 text-sm font-semibold text-ink no-underline hover:opacity-75"
        >
          Explore all tools
          <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
        </Link>
      </div>

      {/* Gliding Workshop Station Tabs */}
      <div
        role="tablist"
        aria-label="Category workshops"
        className="grid grid-cols-2 gap-2.5 sm:grid-cols-4"
      >
        {categories.map((cat, idx) => {
          const isSelected = cat.id === activeId;
          const count = getToolsByCategory(cat.id).length;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => handleSelectCategory(cat.id, idx)}
              className={`th-btn relative flex min-h-[56px] items-center justify-between gap-2 rounded-[12px] border px-3.5 py-2.5 text-left transition-colors ${
                isSelected
                  ? "border-primary/50 text-ink"
                  : "border-line bg-surface text-muted hover:border-line-strong hover:text-ink"
              }`}
            >
              {isSelected && (
                <m.span
                  layoutId="workshop-tab-pill"
                  transition={{ type: "spring", stiffness: 200, damping: 24 }}
                  aria-hidden="true"
                  className="studio-shadow absolute inset-0 rounded-[11px] border border-primary/40 bg-surface"
                />
              )}
              <span className="relative z-10 flex items-center gap-2.5">
                <span
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[7px] border border-ink/15"
                  style={{ backgroundColor: cat.fill, color: cat.textOnFill }}
                >
                  <ToolIcon name={cat.icon} className="h-3.5 w-3.5" />
                </span>
                <span>
                  <span className="block font-mono text-[10px] font-bold text-muted">
                    {cat.number}
                  </span>
                  <span className="block font-display text-sm font-bold text-ink">
                    {cat.name}
                  </span>
                </span>
              </span>
              <span className="relative z-10 hidden font-mono text-xs text-muted sm:inline">
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Direction-Aware Split Workshop Stage */}
      <AnimatePresence mode="wait" initial={false} custom={slideDir}>
        <m.div
          key={activeCat.id}
          custom={slideDir}
          variants={{
            initial: (dir) => ({ opacity: 0, x: dir * 24 }),
            animate: {
              opacity: 1,
              x: 0,
              transition: { duration: 0.24, ease: [0.23, 1, 0.32, 1] },
            },
            exit: (dir) => ({
              opacity: 0,
              x: dir * -18,
              transition: { duration: 0.16, ease: [0.23, 1, 0.32, 1] },
            }),
          }}
          initial="initial"
          animate="animate"
          exit="exit"
          className="grid gap-5 lg:grid-cols-12"
        >
          {/* Left Workshop Monolith */}
          <div
            className="studio-shadow flex flex-col justify-between rounded-[18px] border border-ink/15 p-6 lg:col-span-4"
            style={{ backgroundColor: activeCat.fill, color: activeCat.textOnFill }}
          >
            <div>
              <div className="flex items-center justify-between font-mono text-xs font-bold">
                <span>
                  {activeCat.number} · {activeCat.verb}
                </span>
                <span className="rounded-full border border-current/30 px-2.5 py-0.5 text-[11px]">
                  {activeCatTools.length} {activeCatTools.length === 1 ? "tool" : "tools"}
                </span>
              </div>

              <div className="my-6">
                <CategoryGraphic categoryId={activeCat.id} />
              </div>

              <h3 className="font-display text-3xl font-bold tracking-tight">
                {activeCat.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed opacity-90">
                {activeCat.description}
              </p>
            </div>

            <Link
              to={`/category/${activeCat.id}`}
              className="th-btn mt-6 inline-flex min-h-[42px] w-fit items-center gap-2 rounded-[10px] border border-ink/15 bg-[#FBFAF6] px-4 py-2 font-display text-sm font-bold text-[#252722] no-underline"
            >
              <span>Open {activeCat.name}</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>

          {/* Right Staggered Tools in Selected Workshop */}
          <div
            className={`grid gap-4 lg:col-span-8 ${
              activeCatTools.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3"
            }`}
          >
            {activeCatTools.map((tool) => (
              <ToolCard
                key={tool.id}
                tool={tool}
                isFavorite={isFavorite(tool.id)}
                onToggleFavorite={onToggleFavorite}
                className="h-full"
              />
            ))}
          </div>
        </m.div>
      </AnimatePresence>

      {/* Compact 4-Category Quick Index Strip */}
      <div className="grid gap-3 pt-2 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((cat) => (
          <Link
            key={cat.id}
            to={`/category/${cat.id}`}
            className="group flex items-center justify-between rounded-[12px] border border-line bg-surface px-4 py-3 text-sm no-underline transition-colors hover:border-ink"
          >
            <span className="flex items-center gap-2.5">
              <span
                className="h-2.5 w-2.5 rounded-full border border-ink/40"
                style={{ backgroundColor: cat.fill }}
                aria-hidden="true"
              />
              <span className="font-mono text-xs text-muted">{cat.number}</span>
              <span className="font-display font-bold text-ink">{cat.name}</span>
            </span>
            <ArrowRight
              className="h-4 w-4 text-muted transition-transform duration-150 group-hover:translate-x-1 group-hover:text-ink"
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </Link>
        ))}
      </div>
    </section>
  );
}
