import { Check, Copy } from "lucide-react";
import { useClipboard } from "../../hooks/useClipboard.js";

export function CopyButton({ text, label = "Copy", disabled = false, className = "" }) {
  const { copied, copy } = useClipboard();

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={() => copy(text)}
      className={`inline-flex min-h-[40px] items-center gap-2 rounded-[10px] border px-3.5 py-2 text-sm font-medium transition-colors active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 ${
        copied
          ? "border-success bg-surface-muted text-success"
          : "border-line bg-surface text-ink hover:border-ink/30"
      } ${className}`}
    >
      {copied ? (
        <Check className="h-4 w-4" aria-hidden="true" />
      ) : (
        <Copy className="h-4 w-4" aria-hidden="true" />
      )}
      <span>{copied ? "Copied" : label}</span>
    </button>
  );
}
