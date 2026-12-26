import { useDeferredValue, useId, useMemo, useState } from "react";
import { RotateCcw, Sparkles } from "lucide-react";
import { r as useSmartPayload } from "./useSmartPayload-Cve4fJAI.js";
import { a as ResultStat, c as TextArea, i as CopyButton, l as Field, u as ToolPanel } from "./tool-ui-C-3_jNEE.js";
import { jsx, jsxs } from "react/jsx-runtime";
// src/tools/text/word-counter/logic.js
var wordSegmenter = typeof Intl !== "undefined" && typeof Intl.Segmenter === "function" ? new Intl.Segmenter(void 0, { granularity: "word" }) : null;
var graphemeSegmenter = typeof Intl !== "undefined" && typeof Intl.Segmenter === "function" ? new Intl.Segmenter(void 0, { granularity: "grapheme" }) : null;
function countTextStats(text) {
	if (!text) return {
		words: 0,
		characters: 0,
		charactersNoSpaces: 0,
		sentences: 0,
		paragraphs: 0,
		readingMinutes: 0
	};
	let words = 0;
	if (wordSegmenter) {
		for (const seg of wordSegmenter.segment(text)) if (seg.isWordLike) words++;
	} else {
		const matches = text.trim().match(/\S+/g);
		words = matches ? matches.length : 0;
	}
	let characters = 0;
	let charactersNoSpaces = 0;
	if (graphemeSegmenter) for (const seg of graphemeSegmenter.segment(text)) {
		characters++;
		if (!/^\s+$/.test(seg.segment)) charactersNoSpaces++;
	}
	else {
		const arr = Array.from(text);
		characters = arr.length;
		charactersNoSpaces = arr.filter((ch) => !/\s/.test(ch)).length;
	}
	const trimmed = text.trim();
	const sentences = trimmed ? trimmed.split(/[.!?।]+(?:\s+|$)/).filter((s) => s.trim().length > 0).length : 0;
	const paragraphs = trimmed ? trimmed.split(/\n\s*\n+/).filter((p) => p.trim().length > 0).length : 0;
	const readingMinutes = words > 0 ? Math.max(1, Math.ceil(words / 200)) : 0;
	return {
		words,
		characters,
		charactersNoSpaces,
		sentences,
		paragraphs,
		readingMinutes
	};
}
// src/tools/text/word-counter/index.jsx
function WordCounter() {
	const inputId = useId();
	const { consumeSmartPayload } = useSmartPayload();
	const [text, setText] = useState(() => consumeSmartPayload("word-counter")?.value ?? "");
	const deferredText = useDeferredValue(text);
	const stats = useMemo(() => countTextStats(deferredText), [deferredText]);
	const summary = `Words: ${stats.words}, Characters: ${stats.characters}, Without spaces: ${stats.charactersNoSpaces}, Sentences: ${stats.sentences}, Paragraphs: ${stats.paragraphs}, Est. reading time: ${stats.readingMinutes} min`;
	return /* @__PURE__ */ jsxs("div", {
		className: "space-y-6",
		children: [/* @__PURE__ */ jsx(ToolPanel, {
			title: "Text Input",
			actions: /* @__PURE__ */ jsxs("div", {
				className: "flex flex-wrap gap-2",
				children: [
					/* @__PURE__ */ jsxs("button", {
						type: "button",
						onClick: () => setText("ToolsRoom runs completely inside your browser. Nothing is uploaded, tracked, or stored on a server."),
						className: "inline-flex min-h-[40px] items-center gap-2 rounded-[10px] border border-primary/30 bg-accent-soft px-3.5 py-2 text-sm font-medium text-primary",
						children: [/* @__PURE__ */ jsx(Sparkles, {
							className: "h-4 w-4",
							"aria-hidden": "true"
						}), "Try an example"]
					}),
					/* @__PURE__ */ jsx(CopyButton, {
						text,
						disabled: !text,
						label: "Copy text"
					}),
					/* @__PURE__ */ jsxs("button", {
						type: "button",
						onClick: () => setText(""),
						className: "inline-flex min-h-[44px] items-center gap-2 rounded-[12px] border-[1.5px] border-line bg-bg px-3.5 py-2 text-sm font-semibold text-ink hover:border-ink",
						children: [/* @__PURE__ */ jsx(RotateCcw, {
							className: "h-4 w-4",
							"aria-hidden": "true"
						}), "Clear"]
					})
				]
			}),
			children: /* @__PURE__ */ jsx(Field, {
				id: inputId,
				label: "Paste or type your text",
				hint: "Uses Intl.Segmenter for multi-script words and grapheme-accurate emoji counts.",
				children: /* @__PURE__ */ jsx(TextArea, {
					id: inputId,
					value: text,
					onChange: (e) => setText(e.target.value),
					rows: 8,
					placeholder: "Start typing or paste text here…"
				})
			})
		}), /* @__PURE__ */ jsx(ToolPanel, {
			title: "Counts & Estimate",
			actions: /* @__PURE__ */ jsx(CopyButton, {
				text: summary,
				label: "Copy summary"
			}),
			children: /* @__PURE__ */ jsxs("div", {
				className: "grid gap-3 sm:grid-cols-3",
				children: [
					/* @__PURE__ */ jsx(ResultStat, {
						label: "Words",
						value: stats.words.toLocaleString("en-US"),
						highlight: true
					}),
					/* @__PURE__ */ jsx(ResultStat, {
						label: "Characters",
						value: stats.characters.toLocaleString("en-US")
					}),
					/* @__PURE__ */ jsx(ResultStat, {
						label: "Without Spaces",
						value: stats.charactersNoSpaces.toLocaleString("en-US")
					}),
					/* @__PURE__ */ jsx(ResultStat, {
						label: "Sentences",
						value: stats.sentences.toLocaleString("en-US")
					}),
					/* @__PURE__ */ jsx(ResultStat, {
						label: "Paragraphs",
						value: stats.paragraphs.toLocaleString("en-US")
					}),
					/* @__PURE__ */ jsx(ResultStat, {
						label: "Est. Reading Time",
						value: stats.readingMinutes === 0 ? "0 min" : `~${stats.readingMinutes} min`,
						sub: "Estimate at 200 wpm"
					})
				]
			})
		})]
	});
}
export { WordCounter as default };
