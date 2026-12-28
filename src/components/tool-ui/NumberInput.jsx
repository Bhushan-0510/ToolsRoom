export function NumberInput({
  id,
  value,
  onChange,
  min,
  max,
  step = "any",
  placeholder,
  error,
  hint,
  className = "",
  ...rest
}) {
  const describedBy = [error ? `${id}-error` : null, hint && !error ? `${id}-hint` : null]
    .filter(Boolean)
    .join(" ");

  return (
    <input
      id={id}
      type="number"
      inputMode="decimal"
      value={value}
      onChange={onChange}
      min={min}
      max={max}
      step={step}
      placeholder={placeholder}
      aria-invalid={error ? "true" : undefined}
      aria-describedby={describedBy || undefined}
      className={`min-h-[44px] w-full rounded-[12px] border-[1.5px] bg-bg px-3.5 py-2 font-mono text-base text-ink placeholder:text-muted ${
        error ? "border-error" : "border-line-strong focus:border-primary"
      } ${className}`}
      {...rest}
    />
  );
}
