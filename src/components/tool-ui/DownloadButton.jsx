import { useEffect, useRef, useState } from "react";
import { AlertCircle, Check, Download, Loader2 } from "lucide-react";
import { AnimatePresence, m } from "motion/react";

export function DownloadButton({
  data,
  filename,
  mimeType = "text/plain;charset=utf-8",
  label = "Download",
  disabled = false,
  onClick,
  className = "",
}) {
  const [phase, setPhase] = useState("idle"); // idle | saving | saved | error
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleDownload = () => {
    if (phase !== "idle") return;
    setPhase("saving");

    try {
      if (onClick) {
        onClick();
      } else if (data != null) {
        const blob = data instanceof Blob ? data : new Blob([data], { type: mimeType });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(url), 1000);
      } else {
        throw new Error("No data to download");
      }

      timerRef.current = setTimeout(() => {
        setPhase("saved");
        timerRef.current = setTimeout(() => {
          setPhase("idle");
        }, 1500);
      }, 220);
    } catch {
      setPhase("error");
      timerRef.current = setTimeout(() => {
        setPhase("idle");
      }, 1800);
    }
  };

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={handleDownload}
      className={`th-btn inline-flex min-h-[40px] items-center gap-2 rounded-[10px] border px-4 py-2 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-50 ${
        phase === "saved"
          ? "border-success/40 bg-surface-muted text-success"
          : phase === "error"
            ? "th-error-shake border-error/50 bg-surface-muted text-error"
            : "border-line bg-surface text-ink hover:border-ink"
      } ${className}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        {phase === "saving" ? (
          <m.span
            key="saving"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.14 }}
            className="inline-flex"
          >
            <Loader2 className="h-4 w-4 animate-spin text-primary" strokeWidth={1.75} aria-hidden="true" />
          </m.span>
        ) : phase === "saved" ? (
          <m.span
            key="saved"
            initial={{ opacity: 0, scale: 0.7, rotate: -10 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.7 }}
            transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
            className="inline-flex"
          >
            <Check className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          </m.span>
        ) : phase === "error" ? (
          <m.span
            key="error"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.14 }}
            className="inline-flex"
          >
            <AlertCircle className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          </m.span>
        ) : (
          <m.span
            key="idle"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.14 }}
            className="inline-flex"
          >
            <Download className="h-4 w-4 text-muted" strokeWidth={1.5} aria-hidden="true" />
          </m.span>
        )}
      </AnimatePresence>
      <span>
        {phase === "saving"
          ? "Saving…"
          : phase === "saved"
            ? "Saved"
            : phase === "error"
              ? "Failed"
              : label}
      </span>
    </button>
  );
}
