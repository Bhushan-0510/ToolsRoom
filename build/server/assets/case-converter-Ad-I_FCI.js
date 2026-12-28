import { useId, useMemo, useState } from "react";
import { RotateCcw, Sparkles } from "lucide-react";
import { c as Field, i as CopyButton, l as ToolPanel, r as DownloadButton, s as TextArea } from "./tool-ui-V0-UtKbT.js";
import { t as SegmentedControl } from "./SegmentedControl-CWmGR3wq.js";
import { jsx, jsxs } from "react/jsx-runtime";
// src/tools/text/case-converter/logic.js
function tokenizeLine(line) {
	return line.replace(/([a-z0-9])([A-Z])/g, "$1 $2").split(/[^a-zA-Z0-9]+/).filter(Boolean);
}
function convertCase(text, targetCase) {
	if (!text) return "";
	switch (targetCase) {
		case "upper": return text.toUpperCase();
		case "lower": return text.toLowerCase();
		case "title": return text.replace(/\b\p{L}[\p{L}\p{N}']*/gu, (word) => {
			return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
		});
		case "sentence": return text.toLowerCase().replace(/(^\s*|[.!?]\s+|\n\s*)(\p{L})/gu, (_, prefix, ch) => prefix + ch.toUpperCase());
		case "camel": return text.split("\n").map((line) => {
			return tokenizeLine(line).map((w, idx) => idx === 0 ? w.toLowerCase() : w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join("");
		}).join("\n");
		case "pascal": return text.split("\n").map((line) => {
			return tokenizeLine(line).map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join("");
		}).join("\n");
		case "snake": return text.split("\n").map((line) => tokenizeLine(line).map((w) => w.toLowerCase()).join("_")).join("\n");
		case "kebab": return text.split("\n").map((line) => tokenizeLine(line).map((w) => w.toLowerCase()).join("-")).join("\n");
		default: return text;
	}
}
// src/tools/text/case-converter/index.jsx
var CASES = [
	{
		value: "upper",
		label: "UPPER"
	},
	{
		value: "lower",
		label: "lower"
	},
	{
		value: "title",
		label: "Title"
	},
	{
		value: "sentence",
		label: "Sentence"
	},
	{
		value: "camel",
		label: "camelCase"
	},
	{
		value: "pascal",
		label: "PascalCase"
	},
	{
		value: "snake",
		label: "snake_case"
	},
	{
		value: "kebab",
		label: "kebab-case"
	}
];
function CaseConverter() {
	const inputId = useId();
	const outputId = useId();
	const [text, setText] = useState("hello WORLD example");
	const [targetCase, setTargetCase] = useState("title");
	const output = useMemo(() => convertCase(text, targetCase), [text, targetCase]);
	return /* @__PURE__ */ jsxs("div", {
		className: "space-y-6",
		children: [/* @__PURE__ */ jsx(ToolPanel, {
			title: "Input & Target Case",
			actions: /* @__PURE__ */ jsxs("div", {
				className: "flex flex-wrap gap-2",
				children: [/* @__PURE__ */ jsxs("button", {
					type: "button",
					onClick: () => {
						setText("toolsroom design system\nhello WORLD example");
						setTargetCase("camel");
					},
					className: "inline-flex min-h-[40px] items-center gap-2 rounded-[10px] border border-primary/30 bg-accent-soft px-3.5 py-2 text-sm font-medium text-primary",
					children: [/* @__PURE__ */ jsx(Sparkles, {
						className: "h-4 w-4",
						"aria-hidden": "true"
					}), "Try an example"]
				}), /* @__PURE__ */ jsxs("button", {
					type: "button",
					onClick: () => setText(""),
					className: "inline-flex min-h-[44px] items-center gap-2 rounded-[12px] border-[1.5px] border-line bg-bg px-3.5 py-2 text-sm font-semibold text-ink hover:border-ink",
					children: [/* @__PURE__ */ jsx(RotateCcw, {
						className: "h-4 w-4",
						"aria-hidden": "true"
					}), "Clear"]
				})]
			}),
			children: /* @__PURE__ */ jsxs("div", {
				className: "space-y-4",
				children: [/* @__PURE__ */ jsx(Field, {
					id: inputId,
					label: "Source text",
					children: /* @__PURE__ */ jsx(TextArea, {
						id: inputId,
						value: text,
						onChange: (e) => setText(e.target.value),
						rows: 5,
						placeholder: "Enter text to convert…"
					})
				}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("span", {
					className: "mb-1.5 block text-sm font-semibold text-ink",
					children: "Convert to"
				}), /* @__PURE__ */ jsx(SegmentedControl, {
					label: "Target case",
					options: CASES,
					value: targetCase,
					onChange: setTargetCase
				})] })]
			})
		}), /* @__PURE__ */ jsx(ToolPanel, {
			title: "Converted Output",
			actions: /* @__PURE__ */ jsxs("div", {
				className: "flex flex-wrap gap-2",
				children: [/* @__PURE__ */ jsx(CopyButton, {
					text: output,
					disabled: !output
				}), /* @__PURE__ */ jsx(DownloadButton, {
					data: output,
					filename: `converted-${targetCase}.txt`,
					disabled: !output
				})]
			}),
			children: /* @__PURE__ */ jsx(Field, {
				id: outputId,
				label: "Result",
				children: /* @__PURE__ */ jsx(TextArea, {
					id: outputId,
					value: output,
					readOnly: true,
					rows: 5,
					mono: true
				})
			})
		})]
	});
}
export { CaseConverter as default };
