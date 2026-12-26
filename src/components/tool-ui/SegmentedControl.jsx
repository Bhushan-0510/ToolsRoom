export function SegmentedControl({ label, options, value, onChange, className = "" }) {
  return (
    <div
      role="radiogroup"
      aria-label={label}
      className={`inline-flex flex-wrap gap-1 rounded-[10px] border border-line bg-surface-muted p-1 ${className}`}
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
            className={`min-h-[38px] rounded-[8px] px-3 py-1.5 text-sm font-medium transition-colors ${
              selected
                ? "border border-ink bg-[#191A1C] font-semibold text-[#F4F0E7]"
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
