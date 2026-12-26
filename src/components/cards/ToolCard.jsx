import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { categoryById } from "../../registry/index.js";
import { ToolIcon } from "../../registry/icons.js";
import { FavoriteButton } from "../common/FavoriteButton.jsx";
import { ToolPreview } from "./ToolPreview.jsx";

export function ToolCard({
  tool,
  isFavorite = false,
  onToggleFavorite,
  variant = "standard",
  className = "",
}) {
  const cat = categoryById[tool.category];
  const isCompact = variant === "compact";

  return (
    <article
      className={`th-card group flex flex-col justify-between rounded-[12px] border border-ink/80 bg-surface ${
        isCompact ? "p-4" : "p-5"
      } ${className}`}
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <span
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border border-ink"
            style={{
              backgroundColor: cat?.fill || "#F3CF4D",
              color: cat?.textOnFill || "#191A1C",
            }}
          >
            <ToolIcon name={tool.icon} className="h-5 w-5" />
          </span>

          {onToggleFavorite && (
            <div className="relative z-10">
              <FavoriteButton
                active={isFavorite}
                onToggle={() => onToggleFavorite(tool.id)}
                toolName={tool.name}
              />
            </div>
          )}
        </div>

        <div className="mt-4">
          <h3 className="font-display text-lg font-bold tracking-tight text-ink">
            <Link to={tool.route} className="th-card-link text-ink">
              {tool.name}
            </Link>
          </h3>
          <p className="mt-1 text-sm leading-relaxed text-muted">
            {tool.description}
          </p>
        </div>

        {!isCompact && <ToolPreview toolId={tool.id} />}
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-line pt-3 text-xs font-semibold">
        <span className="inline-flex items-center gap-1.5 font-mono uppercase tracking-wide text-muted">
          <span
            className="h-2 w-2 rounded-full border border-ink/40"
            style={{ backgroundColor: cat?.fill || "#F3CF4D" }}
            aria-hidden="true"
          />
          {cat?.name}
        </span>

        <ArrowRight
          className="h-4 w-4 text-ink transition-transform duration-150 group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </div>
    </article>
  );
}
