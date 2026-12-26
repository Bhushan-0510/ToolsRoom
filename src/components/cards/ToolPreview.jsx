export function ToolPreview({ toolId }) {
  switch (toolId) {
    case "gst-calculator":
      return (
        <div
          aria-hidden="true"
          className="mt-4 rounded-[10px] border border-line bg-surface-muted p-3 font-mono text-xs text-ink"
        >
          <div className="flex items-center justify-between text-muted">
            <span>₹1,000 + 18%</span>
            <span className="rounded bg-[#F05B3F] px-1.5 py-0.5 text-[10px] font-bold text-[#191A1C]">
              CGST+SGST
            </span>
          </div>
          <div className="mt-1.5 flex items-baseline justify-between border-t border-dashed border-line pt-1.5 font-bold">
            <span>Total</span>
            <span className="text-sm">₹1,180.00</span>
          </div>
        </div>
      );

    case "percentage-calculator":
      return (
        <div
          aria-hidden="true"
          className="mt-4 flex items-center justify-between rounded-[10px] border border-line bg-surface-muted p-3"
        >
          <span className="font-mono text-xs font-semibold text-ink">20% of 150 = 30</span>
          <span className="font-display text-xl font-bold text-[#9E2A14]">%</span>
        </div>
      );

    case "age-calculator":
      return (
        <div
          aria-hidden="true"
          className="mt-4 flex items-center justify-between rounded-[10px] border border-line bg-surface-muted p-3 text-xs"
        >
          <span className="font-mono text-muted">14 Mar 2000</span>
          <span className="rounded bg-[#F05B3F] px-2 py-0.5 font-mono font-bold text-[#191A1C]">
            26y 9m 12d
          </span>
        </div>
      );

    case "json-formatter":
      return (
        <div
          aria-hidden="true"
          className="mt-4 rounded-[10px] border border-[#2F323A] bg-[#191A1C] p-3 font-mono text-xs text-[#F4F0E7]"
        >
          <div>{"{"}</div>
          <div className="pl-3 text-[#A9D2BD]">{`"status": "valid",`}</div>
          <div className="pl-3 text-[#F3CF4D]">{`"indent": 2`}</div>
          <div>{"}"}</div>
        </div>
      );

    case "uuid-generator":
      return (
        <div
          aria-hidden="true"
          className="mt-4 flex items-center justify-between rounded-[10px] border border-[#2F323A] bg-[#191A1C] p-3 font-mono text-xs text-[#F4F0E7]"
        >
          <span>3f2a8c1e-4b9d…</span>
          <span className="rounded bg-[#365DCE] px-1.5 py-0.5 text-[10px] font-bold text-white">
            v4
          </span>
        </div>
      );

    case "word-counter":
      return (
        <div
          aria-hidden="true"
          className="mt-4 flex items-baseline justify-between rounded-[10px] border border-line bg-surface-muted p-3"
        >
          <span className="font-editorial text-xl text-ink">“Hello, world!”</span>
          <span className="rounded bg-[#F3CF4D] px-2 py-0.5 font-mono text-xs font-bold text-[#191A1C]">
            2 words
          </span>
        </div>
      );

    case "case-converter":
      return (
        <div
          aria-hidden="true"
          className="mt-4 flex items-center justify-between rounded-[10px] border border-line bg-surface-muted p-3 font-mono text-xs"
        >
          <span className="text-muted">helloWorld</span>
          <span aria-hidden="true">→</span>
          <span className="rounded bg-[#F3CF4D] px-2 py-0.5 font-bold text-[#191A1C]">
            HELLO_WORLD
          </span>
        </div>
      );

    case "qr-generator":
      return (
        <div
          aria-hidden="true"
          className="mt-4 flex items-center justify-between rounded-[10px] border border-line bg-surface-muted p-3"
        >
          <span className="font-mono text-xs text-muted">https://…</span>
          <div className="grid grid-cols-3 gap-0.5 rounded border border-ink bg-white p-1">
            {[1, 1, 1, 1, 0, 1, 1, 0, 1].map((on, i) => (
              <span
                key={i}
                className="h-2 w-2"
                style={{ backgroundColor: on ? "#191A1C" : "transparent" }}
              />
            ))}
          </div>
        </div>
      );

    case "image-compressor":
      return (
        <div
          aria-hidden="true"
          className="mt-4 flex items-center justify-between rounded-[10px] border border-line bg-surface-muted p-3 text-xs"
        >
          <span className="font-mono text-muted line-through">4.0 MB</span>
          <span className="rounded bg-[#A9D2BD] px-2 py-0.5 font-mono font-bold text-[#191A1C]">
            600 KB (-85%)
          </span>
        </div>
      );

    case "pomodoro-timer":
      return (
        <div
          aria-hidden="true"
          className="mt-4 flex items-center justify-between rounded-[10px] border border-line bg-surface-muted p-3"
        >
          <span className="font-mono text-lg font-bold text-ink">25:00</span>
          <span className="rounded bg-[#A9D2BD] px-2 py-0.5 text-xs font-bold text-[#191A1C]">
            Focus
          </span>
        </div>
      );

    default:
      return null;
  }
}
