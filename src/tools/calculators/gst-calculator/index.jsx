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
import { calculateGst } from "./logic.js";

const PRESET_RATES = [5, 18, 40];

export default function GstCalculator() {
  const amountId = useId();
  const customRateId = useId();

  const [amount, setAmount] = useState("1000");
  const [mode, setMode] = useState("add");
  const [rate, setRate] = useState("18");
  const [supplyType, setSupplyType] = useState("intra");

  const result = useMemo(
    () => calculateGst({ amount, rate, mode, supplyType }),
    [amount, rate, mode, supplyType]
  );

  const summaryText = result.ok
    ? [
        `Mode: ${mode === "add" ? "Add GST" : "Remove GST"} (${result.rate}%)`,
        `Base Amount: ${result.formatted.base}`,
        supplyType === "inter"
          ? `IGST (${result.rate}%): ${result.formatted.igst}`
          : `CGST (${result.rate / 2}%): ${result.formatted.cgst}\nSGST (${result.rate / 2}%): ${result.formatted.sgst}`,
        `Total GST: ${result.formatted.tax}`,
        `Total Amount: ${result.formatted.total}`,
      ].join("\n")
    : "";

  const handleReset = () => {
    setAmount("1000");
    setMode("add");
    setRate("18");
    setSupplyType("intra");
  };

  const handleExample = () => {
    setAmount("2500");
    setMode("add");
    setRate("18");
    setSupplyType("intra");
  };

  return (
    <div className="space-y-6">
      <ToolPanel
        title="GST Inputs"
        actions={
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleExample}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-[10px] border border-primary/30 bg-accent-soft px-3.5 py-2 text-sm font-medium text-primary"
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
        <div className="grid gap-5 sm:grid-cols-2">
          <Field
            id={amountId}
            label={mode === "add" ? "Base Amount (INR)" : "Total Inclusive Amount (INR)"}
            error={!result.ok && result.error.includes("Amount") ? result.error : undefined}
          >
            <NumberInput
              id={amountId}
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              min="0"
              step="0.01"
              placeholder="1000"
              error={!result.ok && result.error.includes("Amount") ? result.error : undefined}
            />
          </Field>

          <div className="space-y-1.5">
            <span className="block text-sm font-semibold text-ink">Calculation Mode</span>
            <SegmentedControl
              label="Calculation mode"
              value={mode}
              onChange={setMode}
              options={[
                { value: "add", label: "Add GST" },
                { value: "remove", label: "Remove GST" },
              ]}
            />
          </div>
        </div>

        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <span className="block text-sm font-semibold text-ink">GST Rate (%)</span>
            <div className="flex flex-wrap items-center gap-2">
              {PRESET_RATES.map((preset) => {
                const active = Number(rate) === preset && rate.trim() !== "";
                return (
                  <button
                    key={preset}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setRate(String(preset))}
                    className={`min-h-[40px] rounded-[10px] border px-4 py-2 font-mono text-sm font-medium ${
                      active
                        ? "border-primary/40 bg-accent-soft text-primary"
                        : "border-line bg-surface-muted text-ink hover:border-ink/30"
                    }`}
                  >
                    {preset}%
                  </button>
                );
              })}
              <div className="w-28">
                <label htmlFor={customRateId} className="sr-only">
                  Custom GST rate percentage
                </label>
                <NumberInput
                  id={customRateId}
                  value={rate}
                  onChange={(e) => setRate(e.target.value)}
                  min="0"
                  max="100"
                  step="0.1"
                  placeholder="Custom"
                  error={!result.ok && result.error.includes("rate") ? result.error : undefined}
                />
              </div>
            </div>
            {!result.ok && result.error.includes("rate") && (
              <p role="alert" className="text-xs font-medium text-error">
                {result.error}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <span className="block text-sm font-semibold text-ink">Supply Type</span>
            <SegmentedControl
              label="Supply type"
              value={supplyType}
              onChange={setSupplyType}
              options={[
                { value: "intra", label: "Intra-state (CGST + SGST)" },
                { value: "inter", label: "Inter-state (IGST)" },
              ]}
            />
          </div>
        </div>
      </ToolPanel>

      <ToolPanel
        title="Tax Breakdown"
        actions={<CopyButton text={summaryText} disabled={!result.ok} label="Copy breakdown" />}
      >
        {!result.ok ? (
          <StatusMessage tone="error">{result.error}</StatusMessage>
        ) : (
          <div aria-live="polite" className="space-y-4">
            <div className="grid gap-3 sm:grid-cols-3">
              <ResultStat label="Base Amount" value={result.formatted.base} />
              <ResultStat label={`Total GST (${result.rate}%)`} value={result.formatted.tax} />
              <ResultStat label="Total Amount" value={result.formatted.total} highlight />
            </div>

            {supplyType === "inter" ? (
              <div className="grid gap-3 sm:grid-cols-1">
                <ResultStat
                  label={`IGST (${result.rate}%)`}
                  value={result.formatted.igst}
                  sub="Inter-state supply"
                />
              </div>
            ) : (
              <div className="grid gap-3 sm:grid-cols-2">
                <ResultStat
                  label={`CGST (${result.rate / 2}%)`}
                  value={result.formatted.cgst}
                  sub="Central tax"
                />
                <ResultStat
                  label={`SGST (${result.rate / 2}%)`}
                  value={result.formatted.sgst}
                  sub="State tax"
                />
              </div>
            )}

            <StatusMessage tone="info">
              Computed in integer paise. Some goods and services use other GST slabs or exemptions—always verify the applicable rate.
            </StatusMessage>
          </div>
        )}
      </ToolPanel>
    </div>
  );
}
