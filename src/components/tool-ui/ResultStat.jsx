export function ResultStat({ label, value, sub, highlight = false, className = "" }) {
  return (
    <div
      className={`rounded-[12px] border p-4 ${
        highlight
          ? "border-primary/40 bg-accent-soft text-ink"
          : "border-line bg-surface-muted text-ink"
      } ${className}`}
    >
      <p className={`text-xs font-semibold ${highlight ? "text-primary" : "text-muted"}`}>
        {label}
      </p>
      <p className="mt-1 font-display text-2xl font-bold tabular-nums tracking-tight sm:text-3xl">{value}</p>
      {sub && (
        <p className="mt-1 text-xs text-muted">{sub}</p>
      )}
    </div>
  );
}
