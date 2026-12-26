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
      className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[12px] border-[1.5px] transition-colors ${
        active
          ? "border-ink bg-highlight text-[#17161D]"
          : "border-line bg-surface text-muted hover:border-ink hover:text-ink"
      } ${className}`}
    >
      <Bookmark className="h-4 w-4" fill={active ? "currentColor" : "none"} aria-hidden="true" />
    </button>
  );
}
