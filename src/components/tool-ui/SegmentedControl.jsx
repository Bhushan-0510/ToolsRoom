export function SegmentedControl({ label, options, value, onChange, className = "" }) {
  return (
    <div
      role="radiogroup"
      aria-label={label}
      className={`inline-flex flex-wrap gap-1.5 rounded-[12px] border border-line bg-surface-2 p-1 ${className}`}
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
            className={`min-h-[40px] rounded-[9px] px-3.5 py-1.5 text-sm font-semibold transition-colors ${
              selected
                ? "border border-ink bg-[#111115] text-[#C8FF2E]"
                : "border border-transparent text-muted hover:text-ink"
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
