import { useDeferredValue, useId, useMemo, useState } from "react";
import { RotateCcw, Sparkles } from "lucide-react";
import { useSmartPayload } from "../../../hooks/useSmartPayload.js";
import {
  CopyButton,
  Field,
  ResultStat,
  TextArea,
  ToolPanel,
} from "../../../components/tool-ui/index.js";
import { countTextStats } from "./logic.js";

export default function WordCounter() {
  const inputId = useId();
  const { consumeSmartPayload } = useSmartPayload();
  const [text, setText] = useState(() => consumeSmartPayload("word-counter")?.value ?? "");
  const deferredText = useDeferredValue(text);

  const stats = useMemo(() => countTextStats(deferredText), [deferredText]);

  const summary = `Words: ${stats.words}, Characters: ${stats.characters}, Without spaces: ${stats.charactersNoSpaces}, Sentences: ${stats.sentences}, Paragraphs: ${stats.paragraphs}, Est. reading time: ${stats.readingMinutes} min`;

  return (
    <div className="space-y-6">
      <ToolPanel
        title="Text Input"
        actions={
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() =>
                setText(
                  "Tools Hub runs completely inside your browser. Nothing is uploaded, tracked, or stored on a server."
                )
              }
              className="inline-flex min-h-[44px] items-center gap-2 rounded-[12px] border-[1.5px] border-ink bg-marigold px-3.5 py-2 text-sm font-semibold text-[#14123A]"
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              Try an example
            </button>
            <CopyButton text={text} disabled={!text} label="Copy text" />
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
        <Field
          id={inputId}
          label="Paste or type your text"
          hint="Uses Intl.Segmenter for multi-script words and grapheme-accurate emoji counts."
        >
          <TextArea
            id={inputId}
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={8}
            placeholder="Start typing or paste text here…"
          />
        </Field>
      </ToolPanel>

      <ToolPanel
        title="Counts & Estimate"
        actions={<CopyButton text={summary} label="Copy summary" />}
      >
        <div className="grid gap-3 sm:grid-cols-3">
          <ResultStat label="Words" value={stats.words.toLocaleString("en-US")} highlight />
          <ResultStat label="Characters" value={stats.characters.toLocaleString("en-US")} />
          <ResultStat
            label="Without Spaces"
            value={stats.charactersNoSpaces.toLocaleString("en-US")}
          />
          <ResultStat label="Sentences" value={stats.sentences.toLocaleString("en-US")} />
          <ResultStat label="Paragraphs" value={stats.paragraphs.toLocaleString("en-US")} />
          <ResultStat
            label="Est. Reading Time"
            value={stats.readingMinutes === 0 ? "0 min" : `~${stats.readingMinutes} min`}
            sub="Estimate at 200 wpm"
          />
        </div>
      </ToolPanel>
    </div>
  );
}
