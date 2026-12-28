export function TextArea({
  id,
  value,
  onChange,
  placeholder,
  rows = 6,
  error,
  hint,
  mono = false,
  readOnly = false,
  className = "",
  ...rest
}) {
  const describedBy = [error ? `${id}-error` : null, hint && !error ? `${id}-hint` : null]
    .filter(Boolean)
    .join(" ");

  return (
    <textarea
      id={id}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      rows={rows}
      readOnly={readOnly}
      aria-invalid={error ? "true" : undefined}
      aria-describedby={describedBy || undefined}
      className={`w-full rounded-[12px] border-[1.5px] bg-bg px-3.5 py-2.5 text-ink placeholder:text-muted ${
        mono ? "font-mono text-sm" : "font-sans text-base"
      } ${error ? "border-error" : "border-line-strong focus:border-primary"} ${className}`}
      {...rest}
    />
  );
}
