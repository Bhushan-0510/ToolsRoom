import { Bookmark } from "lucide-react";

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
      className={`inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-[8px] border transition-colors ${
        active
          ? "border-ink bg-[#F3CF4D] text-[#191A1C]"
          : "border-line bg-surface text-muted hover:border-ink hover:text-ink"
      } ${className}`}
    >
      <Bookmark className="h-4 w-4" fill={active ? "currentColor" : "none"} aria-hidden="true" />
    </button>
  );
}
