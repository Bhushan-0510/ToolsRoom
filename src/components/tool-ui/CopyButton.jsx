import { Check, Copy } from "lucide-react";
import { AnimatePresence, m } from "motion/react";
import { useClipboard } from "../../hooks/useClipboard.js";

export function CopyButton({ text, label = "Copy", disabled = false, className = "" }) {
  const { copied, copy } = useClipboard();

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={() => copy(text)}
      className={`th-btn inline-flex min-h-[40px] items-center gap-2 rounded-[8px] border px-3.5 py-2 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-50 ${
        copied
          ? "border-success/40 bg-surface-muted text-success"
          : "border-line bg-surface text-ink hover:border-line-strong"
      } ${className}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        {copied ? (
          <m.span
            key="check"
            initial={{ opacity: 0, scale: 0.7, rotate: -12 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.7 }}
            transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
            className="inline-flex"
          >
            <Check className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          </m.span>
        ) : (
          <m.span
            key="copy"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.14, ease: [0.23, 1, 0.32, 1] }}
            className="inline-flex"
          >
            <Copy className="h-4 w-4 text-muted" strokeWidth={1.5} aria-hidden="true" />
          </m.span>
        )}
      </AnimatePresence>
      <span>{copied ? "Copied" : label}</span>
    </button>
  );
}
