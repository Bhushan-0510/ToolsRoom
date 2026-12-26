import { useEffect, useId, useRef, useState } from "react";
import { RotateCcw, Sparkles } from "lucide-react";
import { useSmartPayload } from "../../../hooks/useSmartPayload.js";
import {
  CopyButton,
  DownloadButton,
  Field,
  FileDrop,
  SegmentedControl,
  StatusMessage,
  TextArea,
  ToolPanel,
} from "../../../components/tool-ui/index.js";
import { FIVE_MB, ONE_MB, processJson } from "./logic.js";

export default function JsonFormatter() {
  const inputId = useId();
  const outputId = useId();
  const { consumeSmartPayload } = useSmartPayload();
  const [initialPayload] = useState(
    () =>
      consumeSmartPayload("json-formatter")?.value ??
      '{\n  "tool": "Tools Hub",\n  "local": true\n}'
  );
  const [input, setInput] = useState(initialPayload);
  const [mode, setMode] = useState("format");
  const [indent, setIndent] = useState("2");
  const [result, setResult] = useState(() =>
    processJson(initialPayload, { mode: "format", indent: "2" })
  );
  const [busy, setBusy] = useState(false);
  const workerRef = useRef(null);
  const reqIdRef = useRef(0);

  useEffect(() => {
    return () => {
      workerRef.current?.terminate();
      workerRef.current = null;
    };
  }, []);

  const runProcess = (nextInput, nextMode, nextIndent) => {
    const byteSize = new TextEncoder().encode(nextInput).length;
    if (byteSize > FIVE_MB) {
      setResult({ ok: false, error: "Input exceeds the 5 MB limit. Split the file into smaller chunks." });
      return;
    }

    if (byteSize > ONE_MB && typeof Worker !== "undefined") {
      setBusy(true);
      if (!workerRef.current) {
        workerRef.current = new Worker(new URL("./worker.js", import.meta.url), { type: "module" });
      }
      const id = ++reqIdRef.current;
      workerRef.current.onmessage = (e) => {
        if (e.data.id === reqIdRef.current) {
          setResult(e.data.result);
          setBusy(false);
        }
      };
      workerRef.current.postMessage({
        id,
        input: nextInput,
        options: { mode: nextMode, indent: nextIndent },
      });
    } else {
      setResult(processJson(nextInput, { mode: nextMode, indent: nextIndent }));
    }
  };

  const handleFiles = async (files) => {
    const file = files[0];
    if (!file) return;
    if (file.size > FIVE_MB) {
      setResult({ ok: false, error: "File exceeds the 5 MB limit." });
      return;
    }
    const text = await file.text();
    setInput(text);
    runProcess(text, mode, indent);
  };

  return (
    <div className="space-y-6">
      <ToolPanel
        title="JSON Input"
        actions={
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                const sample = '{"name":"Tools Hub","local":true,"items":[1,2,3]}';
                setInput(sample);
                runProcess(sample, mode, indent);
              }}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-[12px] border-[1.5px] border-ink bg-marigold px-3.5 py-2 text-sm font-semibold text-[#14123A]"
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              Try an example
            </button>
            <button
              type="button"
              onClick={() => {
                setInput("");
                setResult({ ok: false, error: "Paste JSON or open a .json file to validate or format." });
              }}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-[12px] border-[1.5px] border-line bg-bg px-3.5 py-2 text-sm font-semibold text-ink hover:border-ink"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Clear
            </button>
          </div>
        }
      >
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-4">
            <div>
              <span className="mb-1.5 block text-sm font-semibold text-ink">Action</span>
              <SegmentedControl
                label="JSON action"
                value={mode}
                onChange={(m) => {
                  setMode(m);
                  runProcess(input, m, indent);
                }}
                options={[
                  { value: "format", label: "Format" },
                  { value: "minify", label: "Minify" },
                ]}
              />
            </div>
            {mode === "format" && (
              <div>
                <span className="mb-1.5 block text-sm font-semibold text-ink">Indentation</span>
                <SegmentedControl
                  label="Indentation"
                  value={indent}
                  onChange={(ind) => {
                    setIndent(ind);
                    runProcess(input, mode, ind);
                  }}
                  options={[
                    { value: "2", label: "2 spaces" },
                    { value: "4", label: "4 spaces" },
                    { value: "tab", label: "Tab" },
                  ]}
                />
              </div>
            )}
          </div>

          <Field id={inputId} label="Paste JSON">
            <TextArea
              id={inputId}
              value={input}
              onChange={(e) => {
                const val = e.target.value;
                setInput(val);
                runProcess(val, mode, indent);
              }}
              rows={8}
              mono
              placeholder='{"key": "value"}'
            />
          </Field>

          <FileDrop
            accept=".json,application/json"
            label="Or drop a .json file (up to 5 MB)"
            hint="Files over 1 MB are processed in a background Web Worker."
            onFiles={handleFiles}
          />
        </div>
      </ToolPanel>

      <ToolPanel
        title="Validation & Output"
        actions={
          <div className="flex flex-wrap gap-2">
            <CopyButton text={result.ok ? result.output : ""} disabled={!result.ok} />
            <DownloadButton
              data={result.ok ? result.output : ""}
              filename={mode === "minify" ? "minified.json" : "formatted.json"}
              mimeType="application/json;charset=utf-8"
              disabled={!result.ok}
            />
          </div>
        }
      >
        <div className="space-y-4">
          {busy && <StatusMessage tone="info">Processing in worker…</StatusMessage>}
          {!busy && !result.ok && <StatusMessage tone="error">{result.error}</StatusMessage>}
          {!busy && result.ok && (
            <>
              <StatusMessage tone="success">Valid strict JSON.</StatusMessage>
              {result.unsafeIntegerWarning && (
                <StatusMessage tone="warning">
                  Warning: An integer in this JSON exceeds Number.MAX_SAFE_INTEGER. Reformatting via standard JSON.parse/stringify may alter its precision.
                </StatusMessage>
              )}
              <Field id={outputId} label={`Formatted output (${result.output.split("\n").length} lines · ${result.byteSize} bytes)`}>
                <TextArea
                  id={outputId}
                  value={result.output}
                  readOnly
                  rows={10}
                  mono
                  className="bg-[#111115] text-[#FAF8F3] border-[#2C2C3A]"
                />
              </Field>
            </>
          )}
        </div>
      </ToolPanel>
    </div>
  );
}
