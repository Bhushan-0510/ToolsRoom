import { useId, useMemo, useState } from "react";
import { RotateCcw, Sparkles } from "lucide-react";
import {
  CopyButton,
  DownloadButton,
  Field,
  SegmentedControl,
  TextArea,
  ToolPanel,
} from "../../../components/tool-ui/index.js";
import { convertCase } from "./logic.js";

const CASES = [
  { value: "upper", label: "UPPER" },
  { value: "lower", label: "lower" },
  { value: "title", label: "Title" },
  { value: "sentence", label: "Sentence" },
  { value: "camel", label: "camelCase" },
  { value: "pascal", label: "PascalCase" },
  { value: "snake", label: "snake_case" },
  { value: "kebab", label: "kebab-case" },
];

export default function CaseConverter() {
  const inputId = useId();
  const outputId = useId();
  const [text, setText] = useState("hello WORLD example");
  const [targetCase, setTargetCase] = useState("title");

  const output = useMemo(() => convertCase(text, targetCase), [text, targetCase]);

  return (
    <div className="space-y-6">
      <ToolPanel
        title="Input & Target Case"
        actions={
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                setText("tools hub design system\nhello WORLD example");
                setTargetCase("camel");
              }}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-[12px] border-[1.5px] border-ink bg-marigold px-3.5 py-2 text-sm font-semibold text-[#14123A]"
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              Try an example
            </button>
            <button
              type="button"
              onClick={() => setText("")}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-[12px] border-[1.5px] border-line bg-bg px-3.5 py-2 text-sm font-semibold text-ink hover:border-ink"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Clear
            </button>
          </div>
        }
      >
        <div className="space-y-4">
          <Field id={inputId} label="Source text">
            <TextArea
              id={inputId}
              value={text}
              onChange={(e) => setText(e.target.value)}
              rows={5}
              placeholder="Enter text to convert…"
            />
          </Field>

          <div>
            <span className="mb-1.5 block text-sm font-semibold text-ink">Convert to</span>
            <SegmentedControl
              label="Target case"
              options={CASES}
              value={targetCase}
              onChange={setTargetCase}
            />
          </div>
        </div>
      </ToolPanel>

      <ToolPanel
        title="Converted Output"
        actions={
          <div className="flex flex-wrap gap-2">
            <CopyButton text={output} disabled={!output} />
            <DownloadButton data={output} filename={`converted-${targetCase}.txt`} disabled={!output} />
          </div>
        }
      >
        <Field id={outputId} label="Result">
          <TextArea id={outputId} value={output} readOnly rows={5} mono />
        </Field>
      </ToolPanel>
    </div>
  );
}
