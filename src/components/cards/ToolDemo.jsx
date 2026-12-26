import { useEffect, useState } from "react";

export function ToolDemo({ toolId, active, fill, darkStation = false }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!active) {
      return undefined;
    }
    if (
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      return undefined;
    }
    const id = setInterval(() => {
      setStep((s) => (s + 1) % 4);
    }, 650);
    return () => clearInterval(id);
  }, [active]);

  const boxBg = darkStation ? "bg-[#0E0C2B] border-[#312D66] text-[#F4F3FF]" : "bg-bg border-line text-ink";

  switch (toolId) {
    case "gst-calculator": {
      const total = active ? ["₹1,000", "₹1,060", "₹1,120", "₹1,180"][step] : "₹1,180";
      return (
        <div className={`mt-3 overflow-hidden rounded-[12px] border-[1.5px] p-3 font-mono text-xs ${boxBg}`}>
          <div
            className="transition-transform duration-300"
            style={{ transform: active ? "translateY(-2px)" : "translateY(0)" }}
          >
            <div className="flex justify-between opacity-75">
              <span>Base + 18% GST</span>
              <span>+₹180</span>
            </div>
            <div className="mt-1.5 flex items-baseline justify-between border-t border-dashed border-line pt-1.5 font-bold">
              <span>Total</span>
              <span className="text-sm tabular-nums">{total}</span>
            </div>
          </div>
        </div>
      );
    }

    case "percentage-calculator": {
      const pct = active ? [5, 10, 15, 20][step] : 20;
      const dash = 88;
      const offset = dash - (dash * pct) / 100;
      return (
        <div className={`mt-3 flex items-center justify-between rounded-[12px] border-[1.5px] p-3 ${boxBg}`}>
          <div className="text-xs font-semibold">
            <div className="opacity-70">20% of 150</div>
            <div className="mt-0.5 text-sm font-bold tabular-nums">= {Math.round((pct / 100) * 150)}</div>
          </div>
          <svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true">
            <circle cx="18" cy="18" r="14" fill="none" stroke="currentColor" strokeOpacity="0.15" strokeWidth="4" />
            <circle
              cx="18"
              cy="18"
              r="14"
              fill="none"
              stroke={fill}
              strokeWidth="4"
              strokeDasharray={dash}
              strokeDashoffset={offset}
              strokeLinecap="round"
              transform="rotate(-90 18 18)"
              style={{ transition: "stroke-dashoffset 250ms ease" }}
            />
          </svg>
        </div>
      );
    }

    case "age-calculator": {
      const year = active ? ["2000", "2008", "2016", "2026"][step] : "2026";
      return (
        <div className={`mt-3 flex items-center justify-between rounded-[12px] border-[1.5px] p-3 ${boxBg}`}>
          <span className="text-xs font-semibold opacity-80">14 Mar 2000 →</span>
          <span
            className="inline-block rounded-[8px] border-[1.5px] border-ink px-2.5 py-1 text-xs font-bold text-[#14123A] transition-transform duration-200"
            style={{
              backgroundColor: fill,
              transform: active && step % 2 === 1 ? "rotateX(18deg)" : "rotateX(0deg)",
            }}
          >
            {year}
          </span>
        </div>
      );
    }

    case "word-counter": {
      const words = ["Hello", "world"];
      const count = active ? [1, 2, 2, 2][step] : 2;
      return (
        <div className={`mt-3 flex items-center justify-between rounded-[12px] border-[1.5px] p-3 text-xs ${boxBg}`}>
          <div className="flex gap-1.5 font-medium">
            {words.map((w, i) => (
              <span
                key={w}
                className="rounded px-1.5 py-0.5 transition-colors duration-200"
                style={{
                  backgroundColor: active && i <= step ? fill : "transparent",
                  color: active && i <= step ? "#14123A" : "inherit",
                }}
              >
                {w}
              </span>
            ))}
          </div>
          <span className="font-bold tabular-nums">{count} words</span>
        </div>
      );
    }

    case "case-converter": {
      const upper = active ? step % 2 === 1 : false;
      return (
        <div className={`mt-3 flex items-center justify-between rounded-[12px] border-[1.5px] p-3 text-xs font-bold ${boxBg}`}>
          <span className="opacity-70">hello</span>
          <span aria-hidden="true">→</span>
          <span
            className="rounded-[8px] border-[1.5px] border-ink px-2 py-0.5 text-[#14123A] transition-transform duration-200"
            style={{
              backgroundColor: fill,
              transform: upper ? "scale(1.06)" : "scale(1)",
            }}
          >
            {upper ? "HELLO" : "Hello"}
          </span>
        </div>
      );
    }

    case "json-formatter": {
      const expanded = active ? step >= 1 : false;
      return (
        <div className={`mt-3 rounded-[12px] border-[1.5px] p-3 font-mono text-xs ${boxBg}`}>
          {expanded ? (
            <div className="space-y-0.5" style={{ color: fill }}>
              <div>{"{"}</div>
              <div className="pl-3">{`"a": 1`}</div>
              <div>{"}"}</div>
            </div>
          ) : (
            <div style={{ color: fill }}>{`{"a":1}`}</div>
          )}
        </div>
      );
    }

    case "uuid-generator": {
      const samples = ["3f2a…9c1e", "8b4c…1d7a", "e91f…4a20", "3f2a…9c1e"];
      const val = active ? samples[step] : "3f2a…9c1e";
      return (
        <div className={`mt-3 flex items-center justify-between rounded-[12px] border-[1.5px] p-3 font-mono text-xs ${boxBg}`}>
          <span style={{ color: darkStation ? fill : undefined }}>{val}</span>
          <span className="rounded px-1.5 py-0.5 text-[11px] font-bold" style={{ backgroundColor: fill, color: "#14123A" }}>
            {active && step === 3 ? "Locked" : "v4"}
          </span>
        </div>
      );
    }

    case "qr-generator": {
      const cells = [1, 1, 1, 1, 0, 1, 1, 0, 1];
      return (
        <div className={`mt-3 flex items-center justify-between rounded-[12px] border-[1.5px] p-3 ${boxBg}`}>
          <span className="text-xs font-semibold">link → QR</span>
          <div className="grid grid-cols-3 gap-0.5 rounded bg-white p-1 border border-ink">
            {cells.map((on, i) => (
              <span
                key={i}
                className="h-2 w-2 transition-opacity duration-200"
                style={{
                  backgroundColor: on ? "#14123A" : "transparent",
                  opacity: active && i > step * 2 + 2 ? 0.2 : 1,
                }}
              />
            ))}
          </div>
        </div>
      );
    }

    case "image-compressor": {
      const scale = active ? [1, 0.88, 0.78, 0.72][step] : 0.85;
      const label = active ? ["4.0 MB", "2.1 MB", "980 KB", "600 KB"][step] : "600 KB";
      return (
        <div className={`mt-3 flex items-center justify-between rounded-[12px] border-[1.5px] p-3 text-xs ${boxBg}`}>
          <div
            className="flex h-8 w-10 items-center justify-center rounded border-[1.5px] border-ink font-bold text-[#14123A] transition-transform duration-300"
            style={{ backgroundColor: fill, transform: `scale(${scale})` }}
          >
            JPG
          </div>
          <span className="font-bold tabular-nums">4 MB → {label}</span>
        </div>
      );
    }

    case "pomodoro-timer": {
      const angle = active ? [0, 90, 180, 270][step] : 90;
      return (
        <div className={`mt-3 flex items-center justify-between rounded-[12px] border-[1.5px] p-3 ${boxBg}`}>
          <span className="font-mono text-sm font-bold tabular-nums">25:00</span>
          <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true">
            <circle cx="16" cy="16" r="13" fill="none" stroke="currentColor" strokeOpacity="0.2" strokeWidth="2.5" />
            <line
              x1="16"
              y1="16"
              x2="16"
              y2="6"
              stroke={fill}
              strokeWidth="2.5"
              strokeLinecap="round"
              transform={`rotate(${angle} 16 16)`}
              style={{ transition: "transform 250ms ease" }}
            />
          </svg>
        </div>
      );
    }

    default:
      return null;
  }
}
