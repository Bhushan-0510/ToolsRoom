export function StatusMessage({ tone = "info", children, className = "" }) {
  if (!children) return null;

  const toneClasses = {
    info: "border-line bg-bg text-ink",
    success: "border-success bg-surface text-success",
    warning: "border-warning bg-surface text-warning",
    error: "th-error-shake border-error bg-surface text-error",
  };

  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      aria-live={tone === "error" ? "assertive" : "polite"}
      className={`rounded-[12px] border-[1.5px] px-4 py-3 text-sm font-medium ${
        toneClasses[tone] || toneClasses.info
      } ${className}`}
    >
      {children}
    </div>
  );
}
