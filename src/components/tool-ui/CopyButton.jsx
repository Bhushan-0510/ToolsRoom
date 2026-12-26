import { Check, Copy } from "lucide-react";
import { useClipboard } from "../../hooks/useClipboard.js";

export function CopyButton({ text, label = "Copy", disabled = false, className = "" }) {
  const { copied, copy } = useClipboard();

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={() => copy(text)}
      className={`inline-flex min-h-[44px] items-center gap-2 rounded-[12px] border-[1.5px] px-4 py-2 text-sm font-semibold transition-all duration-150 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 ${
        copied
          ? "border-ink bg-mint text-[#14123A]"
          : "border-line bg-surface text-ink hover:border-ink"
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
