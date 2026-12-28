import { Bookmark } from "lucide-react";
import { m } from "motion/react";

export function FavoriteButton({ active, onToggle, toolName, className = "" }) {
  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        onToggle();
      }}
      aria-pressed={active}
      aria-label={active ? `Remove ${toolName} from favorites` : `Save ${toolName} to favorites`}
      className={`th-btn inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-[8px] border transition-colors ${
        active
          ? "border-ink/25 bg-butter text-[#121514]"
          : "border-line bg-surface text-muted hover:border-line-strong hover:text-ink"
      } ${className}`}
    >
      <m.span
        key={active ? "saved" : "unsaved"}
        initial={{ scaleX: 1.24, scaleY: 0.76 }}
        animate={{ scaleX: 1, scaleY: 1 }}
        transition={{ type: "spring", stiffness: 520, damping: 22 }}
        className="inline-flex items-center justify-center"
      >
        <Bookmark
          className="h-4 w-4"
          strokeWidth={1.5}
          fill={active ? "currentColor" : "none"}
          aria-hidden="true"
        />
      </m.span>
    </button>
  );
}
