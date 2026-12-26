import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";
import { categoryById } from "../../registry/index.js";
import { ToolIcon } from "../../registry/icons.js";
import { FavoriteButton } from "../common/FavoriteButton.jsx";

export function ToolCard({
  tool,
  isFavorite = false,
  onToggleFavorite,
  darkStation = false,
  className = "",
}) {
  const cat = categoryById[tool.category];

  return (
    <article
      className={`th-card-hover group relative flex flex-col justify-between rounded-[20px] border-[1.5px] p-5 ${
        darkStation
          ? "border-[#34323F] bg-[#1C1B24] text-[#F2F0F7]"
          : "border-line bg-surface text-ink"
      } ${className}`}
    >
      <div className="flex items-start justify-between gap-3">
        <span
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] border-[1.5px] border-ink text-[#17161D]"
          style={{ backgroundColor: cat?.fill || "#C6F432" }}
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

      <Link
        to={tool.route}
        className="mt-4 block focus:outline-none after:absolute after:inset-0 after:rounded-[20px]"
      >
        <h3 className="font-display text-lg font-bold tracking-tight group-hover:underline">
          {tool.name}
        </h3>
        <p
          className={`mt-1.5 line-clamp-2 text-sm ${
            darkStation ? "text-[#A8A4B8]" : "text-muted"
          }`}
        >
          {tool.description}
        </p>
        <div className="mt-4 flex items-center justify-between text-xs font-semibold">
          <span
            className="font-mono uppercase tracking-wide"
            style={darkStation ? { color: cat?.fill } : undefined}
          >
            {cat?.name}
          </span>
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
        </div>
      </Link>
    </article>
  );
}
