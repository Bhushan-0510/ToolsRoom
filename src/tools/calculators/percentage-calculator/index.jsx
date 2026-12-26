import { useId, useMemo, useState } from "react";
import { RotateCcw, Sparkles } from "lucide-react";
import {
  CopyButton,
  Field,
  NumberInput,
  ResultStat,
  SegmentedControl,
  StatusMessage,
  ToolPanel,
} from "../../../components/tool-ui/index.js";
import { calculatePercentage } from "./logic.js";

const MODES = [
  { value: "percent-of", label: "X% of Y" },
  { value: "what-percent", label: "X is what % of Y" },
  { value: "percent-change", label: "% change A → B" },
  { value: "adjust", label: "Add / Subtract %" },
];

export default function PercentageCalculator() {
  const idA = useId();
  const idB = useId();
  const [mode, setMode] = useState("percent-of");
  const [a, setA] = useState("20");
  const [b, setB] = useState("150");
  const [adjustOp, setAdjustOp] = useState("add");

  const result = useMemo(
    () => calculatePercentage({ mode, a, b, adjustOp }),
    [mode, a, b, adjustOp]
  );

  const labels = {
    "percent-of": ["Percentage (X%)", "Value (Y)"],
    "what-percent": ["Part (X)", "Whole (Y)"],
    "percent-change": ["Starting value (A)", "New value (B)"],
    adjust: ["Base value", "Percentage (%)"],
  }[mode];

  const handleReset = () => {
    setMode("percent-of");
    setA("20");
    setB("150");
    setAdjustOp("add");
  };

  return (
    <div className="space-y-6">
      <ToolPanel
        title="Percentage Inputs"
        actions={
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                setMode("percent-change");
                setA("50");
                setB("75");
              }}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-[12px] border-[1.5px] border-ink bg-marigold px-3.5 py-2 text-sm font-semibold text-[#14123A]"
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              Try an example
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-[12px] border-[1.5px] border-line bg-bg px-3.5 py-2 text-sm font-semibold text-ink hover:border-ink"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Reset
            </button>
          </div>
        }
      >
        <div className="space-y-4">
          <div>
            <span className="mb-1.5 block text-sm font-semibold text-ink">Mode</span>
            <SegmentedControl label="Percentage mode" options={MODES} value={mode} onChange={setMode} />
          </div>

          {mode === "adjust" && (
            <div>
              <span className="mb-1.5 block text-sm font-semibold text-ink">Operation</span>
              <SegmentedControl
                label="Adjustment operation"
                value={adjustOp}
                onChange={setAdjustOp}
                options={[
                  { value: "add", label: "Add %" },
                  { value: "subtract", label: "Subtract %" },
                ]}
              />
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <Field id={idA} label={labels[0]}>
              <NumberInput id={idA} value={a} onChange={(e) => setA(e.target.value)} />
            </Field>
            <Field id={idB} label={labels[1]}>
              <NumberInput id={idB} value={b} onChange={(e) => setB(e.target.value)} />
            </Field>
          </div>
        </div>
      </ToolPanel>

      <ToolPanel
        title="Result"
        actions={
          <CopyButton
            text={result.ok ? `${result.formatted} (${result.formula})` : ""}
            disabled={!result.ok}
            label="Copy result"
          />
        }
      >
        {!result.ok ? (
          <StatusMessage tone="error">{result.error}</StatusMessage>
        ) : (
          <div aria-live="polite" className="space-y-4">
            <ResultStat label="Calculated Value" value={result.formatted} highlight />
            <div className="rounded-[12px] border-[1.5px] border-line bg-bg p-4 font-mono text-sm text-ink">
              {result.formula}
            </div>
          </div>
        )}
      </ToolPanel>
    </div>
  );
}
