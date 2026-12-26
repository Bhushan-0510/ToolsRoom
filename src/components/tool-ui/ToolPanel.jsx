export function ToolPanel({ title, actions, children, className = "" }) {
  return (
    <section
      className={`rounded-[20px] border-[1.5px] border-line bg-surface p-5 sm:p-6 ${className}`}
    >
      {(title || actions) && (
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          {title && <h2 className="font-display text-lg font-bold">{title}</h2>}
          {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
        </div>
      )}
      {children}
    </section>
  );
}
