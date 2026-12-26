import { useId, useMemo, useState } from "react";
import { RotateCcw, Sparkles } from "lucide-react";
import {
  CopyButton,
  Field,
  ResultStat,
  StatusMessage,
  ToolPanel,
} from "../../../components/tool-ui/index.js";
import { useHydrated } from "../../../hooks/useHydrated.js";
import { calculateAge, getLocalTodayIso } from "./logic.js";

export default function AgeCalculator() {
  const birthId = useId();
  const asOfId = useId();
  const hydrated = useHydrated();
  const defaultToday = hydrated ? getLocalTodayIso() : "2026-12-26";

  const [birthDate, setBirthDate] = useState("1998-05-14");
  const [asOfOverride, setAsOfOverride] = useState(null);
  const asOfDate = asOfOverride ?? defaultToday;

  const result = useMemo(
    () => calculateAge(birthDate, asOfDate),
    [birthDate, asOfDate]
  );

  const summary = result.ok
    ? `Age: ${result.years} years, ${result.months} months, ${result.days} days (${result.totalDays.toLocaleString()} total days). Next birthday: ${result.nextBirthdayIso} (${result.daysToNextBirthday} days).`
    : "";

  const handleReset = () => {
    setBirthDate("1998-05-14");
    setAsOfOverride(null);
  };

  return (
    <div className="space-y-6">
      <ToolPanel
        title="Dates"
        actions={
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                setBirthDate("2000-02-29");
                setAsOfOverride(null);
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
        <div className="grid gap-4 sm:grid-cols-2">
          <Field id={birthId} label="Date of birth">
            <input
              id={birthId}
              type="date"
              value={birthDate}
              onChange={(e) => setBirthDate(e.target.value)}
              className="min-h-[44px] w-full rounded-[12px] border-[1.5px] border-line bg-bg px-3.5 py-2 font-mono text-base text-ink focus:border-primary"
            />
          </Field>

          <Field id={asOfId} label="Calculate age as of">
            <input
              id={asOfId}
              type="date"
              value={asOfDate}
              onChange={(e) => setAsOfOverride(e.target.value)}
              className="min-h-[44px] w-full rounded-[12px] border-[1.5px] border-line bg-bg px-3.5 py-2 font-mono text-base text-ink focus:border-primary"
            />
          </Field>
        </div>
      </ToolPanel>

      <ToolPanel
        title="Age Breakdown"
        actions={<CopyButton text={summary} disabled={!result.ok} label="Copy summary" />}
      >
        {!result.ok ? (
          <StatusMessage tone="error">{result.error}</StatusMessage>
        ) : (
          <div aria-live="polite" className="space-y-4">
            <div className="grid gap-3 sm:grid-cols-3">
              <ResultStat
                label="Exact Age"
                value={`${result.years}y ${result.months}m ${result.days}d`}
                highlight
              />
              <ResultStat
                label="Total Days"
                value={result.totalDays.toLocaleString("en-US")}
              />
              <ResultStat
                label="Next Birthday"
                value={`${result.daysToNextBirthday} days`}
                sub={result.nextBirthdayIso}
              />
            </div>

            <StatusMessage tone="info">
              Calculated using UTC calendar arithmetic. In non-leap years, a 29 February birthday is counted on 1 March.
            </StatusMessage>
          </div>
        )}
      </ToolPanel>
    </div>
  );
}
