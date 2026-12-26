export function ResultStat({ label, value, sub, highlight = false, className = "" }) {
  return (
    <div
      className={`rounded-[12px] border p-4 ${
        highlight
          ? "border-ink bg-[#C8FF2E] text-[#111115]"
          : "border-line bg-surface-2 text-ink"
      } ${className}`}
    >
      <p className={`text-xs font-semibold ${highlight ? "text-[#111115]/85" : "text-muted"}`}>
        {label}
      </p>
      <p className="mt-1 font-display text-2xl font-extrabold tabular-nums sm:text-3xl">{value}</p>
      {sub && (
        <p className={`mt-1 text-xs ${highlight ? "text-[#111115]/80" : "text-muted"}`}>{sub}</p>
      )}
    </div>
  );
}
