import { useId } from "react";
import { m } from "motion/react";

export function SegmentedControl({
  label,
  options,
  value,
  onChange,
  tone = "auto",
  className = "",
}) {
  const groupId = useId();
  const isDarkSurface = tone === "dark";

  return (
    <div
      role="radiogroup"
      aria-label={label}
      className={`inline-flex flex-wrap gap-1 rounded-[10px] border p-1 ${
        isDarkSurface
          ? "border-[#2F323A] bg-[#141518]"
          : "border-line bg-surface-muted"
      } ${className}`}
    >
      {options.map((opt) => {
        const selected = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onChange(opt.value)}
            className={`th-btn relative min-h-[34px] rounded-[8px] px-3 py-1 text-xs font-medium transition-colors duration-150 sm:text-sm ${
              isDarkSurface
                ? selected
                  ? "text-[#F1EFEA]"
                  : "text-[#9AA39E] hover:text-[#F1EFEA]"
                : selected
                  ? "text-ink"
                  : "text-muted hover:text-ink"
            }`}
          >
            {selected && (
              <m.span
                layoutId={`seg-${groupId}`}
                transition={{
                  type: "spring",
                  stiffness: 260,
                  damping: 26,
                  mass: 0.9,
                }}
                aria-hidden="true"
                className={`absolute inset-0 rounded-[7px] border shadow-xs ${
                  isDarkSurface
                    ? "border-[#3ED6A4]/35 bg-[#162723]"
                    : "border-line-strong bg-surface"
                }`}
              />
            )}
            <m.span
              animate={selected ? { scaleX: [1, 1.04, 1], scaleY: [1, 0.96, 1] } : { scaleX: 1, scaleY: 1 }}
              transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
              className="relative z-10 inline-block"
            >
              {opt.label}
            </m.span>
          </button>
        );
      })}
    </div>
  );
}
