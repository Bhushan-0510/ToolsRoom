import { useId, useState } from "react";
import { RefreshCw } from "lucide-react";
import {
  CopyButton,
  DownloadButton,
  Field,
  NumberInput,
  StatusMessage,
  ToolPanel,
} from "../../../components/tool-ui/index.js";
import { generateUuids } from "./logic.js";

export default function UuidGenerator() {
  const countId = useId();
  const [count, setCount] = useState("5");
  const [uppercase, setUppercase] = useState(false);
  const [noHyphens, setNoHyphens] = useState(false);
  const [result, setResult] = useState(() =>
    generateUuids({ count: 5, uppercase: false, noHyphens: false })
  );

  const regenerate = (nextCount = count, nextUpper = uppercase, nextNoHyphens = noHyphens) => {
    setResult(
      generateUuids({
        count: Number(nextCount),
        uppercase: nextUpper,
        noHyphens: nextNoHyphens,
      })
    );
  };

  const allText = result.ok ? result.values.join("\n") : "";

  return (
    <div className="space-y-6">
      <ToolPanel
        title="Options"
        actions={
          <button
            type="button"
            onClick={() => regenerate()}
            className="th-btn inline-flex min-h-[44px] items-center gap-2 rounded-[12px] border border-primary/30 bg-primary px-4 py-2 text-sm font-semibold text-[#FAF8F4] dark:text-[#0A0E0D]"
          >
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            Generate
          </button>
        }
      >
        <div className="grid gap-4 sm:grid-cols-3 sm:items-end">
          <Field
            id={countId}
            label="Count (1–1000)"
            error={!result.ok ? result.error : undefined}
          >
            <NumberInput
              id={countId}
              value={count}
              min="1"
              max="1000"
              step="1"
              onChange={(e) => {
                setCount(e.target.value);
                regenerate(e.target.value, uppercase, noHyphens);
              }}
              error={!result.ok ? result.error : undefined}
            />
          </Field>

          <label className="flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-[12px] border-[1.5px] border-line bg-bg px-4 py-2 text-sm font-semibold">
            <input
              type="checkbox"
              checked={uppercase}
              onChange={(e) => {
                setUppercase(e.target.checked);
                regenerate(count, e.target.checked, noHyphens);
              }}
              className="h-4 w-4 accent-primary"
            />
            Uppercase
          </label>

          <label className="flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-[12px] border-[1.5px] border-line bg-bg px-4 py-2 text-sm font-semibold">
            <input
              type="checkbox"
              checked={noHyphens}
              onChange={(e) => {
                setNoHyphens(e.target.checked);
                regenerate(count, uppercase, e.target.checked);
              }}
              className="h-4 w-4 accent-primary"
            />
            Remove hyphens
          </label>
        </div>
      </ToolPanel>

      <ToolPanel
        title="Generated UUIDs (v4)"
        actions={
          <div className="flex flex-wrap gap-2">
            <CopyButton text={allText} disabled={!result.ok || result.values.length === 0} label="Copy all" />
            <DownloadButton
              data={allText}
              filename="uuids.txt"
              disabled={!result.ok || result.values.length === 0}
            />
          </div>
        }
      >
        {!result.ok ? (
          <StatusMessage tone="error">{result.error}</StatusMessage>
        ) : (
          <ul aria-live="polite" className="max-h-96 space-y-2 overflow-y-auto pr-1">
            {result.values.map((uuid, idx) => (
              <li
                key={`${idx}-${uuid}`}
                className="flex items-center justify-between gap-3 rounded-[12px] border-[1.5px] border-line bg-bg px-3.5 py-2"
              >
                <code className="truncate font-mono text-sm text-ink">{uuid}</code>
                <CopyButton text={uuid} label="Copy" />
              </li>
            ))}
          </ul>
        )}
      </ToolPanel>
    </div>
  );
}
