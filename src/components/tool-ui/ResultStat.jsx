export function ResultStat({ label, value, sub, highlight = false, className = "" }) {
  return (
    <div
      className={`rounded-[12px] border-[1.5px] p-4 ${
        highlight
          ? "border-ink bg-highlight text-[#17161D]"
          : "border-line bg-bg text-ink"
      } ${className}`}
    >
      <p className={`text-xs font-semibold uppercase tracking-wide ${highlight ? "text-[#17161D]/80" : "text-muted"}`}>
        {label}
      </p>
      <p className="mt-1 font-mono text-xl font-semibold tabular-nums sm:text-2xl">{value}</p>
      {sub && (
        <p className={`mt-1 text-xs ${highlight ? "text-[#17161D]/80" : "text-muted"}`}>{sub}</p>
      )}
    </div>
  );
}
