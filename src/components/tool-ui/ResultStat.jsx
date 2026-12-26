export function ResultStat({ label, value, sub, highlight = false, className = "" }) {
  return (
    <div
      className={`rounded-[12px] border-[1.5px] p-4 ${
        highlight
          ? "border-ink bg-marigold text-[#14123A]"
          : "border-line bg-bg text-ink"
      } ${className}`}
    >
      <p className={`text-xs font-semibold ${highlight ? "text-[#14123A]/85" : "text-muted"}`}>
        {label}
      </p>
      <p className="mt-1 font-display text-2xl font-extrabold tabular-nums sm:text-3xl">{value}</p>
      {sub && (
        <p className={`mt-1 text-xs ${highlight ? "text-[#14123A]/80" : "text-muted"}`}>{sub}</p>
      )}
    </div>
  );
}
