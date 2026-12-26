export function SegmentedControl({ label, options, value, onChange, className = "" }) {
  return (
    <div
      role="radiogroup"
      aria-label={label}
      className={`inline-flex flex-wrap gap-1.5 rounded-[12px] border-[1.5px] border-line bg-bg p-1 ${className}`}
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
                ? "border-[1.5px] border-ink bg-highlight text-[#17161D]"
                : "border-[1.5px] border-transparent text-muted hover:text-ink"
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
