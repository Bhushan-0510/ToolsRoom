export function ResultStat({ label, value, sub, highlight = false, className = "" }) {
  return (
    <div
      className={`rounded-[10px] border p-4 ${
        highlight
          ? "border-ink bg-[#F3CF4D] text-[#191A1C]"
          : "border-line bg-surface-muted text-ink"
      } ${className}`}
    >
      <p className={`text-xs font-semibold ${highlight ? "text-[#191A1C]/85" : "text-muted"}`}>
        {label}
      </p>
      <p className="mt-1 font-display text-2xl font-bold tabular-nums tracking-tight sm:text-3xl">{value}</p>
      {sub && (
        <p className={`mt-1 text-xs ${highlight ? "text-[#191A1C]/80" : "text-muted"}`}>{sub}</p>
      )}
    </div>
  );
}
