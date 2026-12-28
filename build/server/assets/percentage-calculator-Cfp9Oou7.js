import { useId, useMemo, useState } from "react";
import { RotateCcw, Sparkles } from "lucide-react";
import { a as ResultStat, c as Field, i as CopyButton, l as ToolPanel, o as NumberInput, t as StatusMessage } from "./tool-ui-V0-UtKbT.js";
import { t as SegmentedControl } from "./SegmentedControl-CWmGR3wq.js";
import { jsx, jsxs } from "react/jsx-runtime";
// src/tools/calculators/percentage-calculator/logic.js
function formatNumber(n, maxDecimals = 6) {
	if (!Number.isFinite(n)) return "—";
	const rounded = Number(n.toFixed(maxDecimals));
	return new Intl.NumberFormat("en-US", { maximumFractionDigits: maxDecimals }).format(rounded);
}
function calculatePercentage({ mode, a, b, adjustOp = "add" }) {
	const rawA = typeof a === "string" ? a.trim() : String(a ?? "");
	const rawB = typeof b === "string" ? b.trim() : String(b ?? "");
	if (rawA === "" || rawB === "") return {
		ok: false,
		error: "Enter both values to calculate."
	};
	const numA = Number(rawA);
	const numB = Number(rawB);
	if (!Number.isFinite(numA) || !Number.isFinite(numB)) return {
		ok: false,
		error: "Both inputs must be valid numbers."
	};
	if (mode === "percent-of") {
		const value = numA / 100 * numB;
		return {
			ok: true,
			value,
			formatted: formatNumber(value),
			formula: `(${formatNumber(numA)} / 100) × ${formatNumber(numB)} = ${formatNumber(value)}`
		};
	}
	if (mode === "what-percent") {
		if (numB === 0) return {
			ok: false,
			error: "Cannot divide by zero when the base value is 0."
		};
		const value = numA / numB * 100;
		return {
			ok: true,
			value,
			formatted: `${formatNumber(value)}%`,
			formula: `(${formatNumber(numA)} / ${formatNumber(numB)}) × 100 = ${formatNumber(value)}%`
		};
	}
	if (mode === "percent-change") {
		if (numA === 0) return {
			ok: false,
			error: "Percentage change is undefined when the starting value is 0."
		};
		const value = (numB - numA) / Math.abs(numA) * 100;
		const sign = value > 0 ? "+" : "";
		return {
			ok: true,
			value,
			formatted: `${sign}${formatNumber(value)}%`,
			formula: `((${formatNumber(numB)} − ${formatNumber(numA)}) / |${formatNumber(numA)}|) × 100 = ${sign}${formatNumber(value)}%`
		};
	}
	if (mode === "adjust") {
		const delta = numA * numB / 100;
		const value = adjustOp === "subtract" ? numA - delta : numA + delta;
		const opSymbol = adjustOp === "subtract" ? "−" : "+";
		return {
			ok: true,
			value,
			delta,
			formatted: formatNumber(value),
			formula: `${formatNumber(numA)} ${opSymbol} (${formatNumber(numB)}% of ${formatNumber(numA)}) = ${formatNumber(value)}`
		};
	}
	return {
		ok: false,
		error: "Unsupported calculation mode."
	};
}
// src/tools/calculators/percentage-calculator/index.jsx
var MODES = [
	{
		value: "percent-of",
		label: "X% of Y"
	},
	{
		value: "what-percent",
		label: "X is what % of Y"
	},
	{
		value: "percent-change",
		label: "% change A → B"
	},
	{
		value: "adjust",
		label: "Add / Subtract %"
	}
];
function PercentageCalculator() {
	const idA = useId();
	const idB = useId();
	const [mode, setMode] = useState("percent-of");
	const [a, setA] = useState("20");
	const [b, setB] = useState("150");
	const [adjustOp, setAdjustOp] = useState("add");
	const result = useMemo(() => calculatePercentage({
		mode,
		a,
		b,
		adjustOp
	}), [
		mode,
		a,
		b,
		adjustOp
	]);
	const labels = {
		"percent-of": ["Percentage (X%)", "Value (Y)"],
		"what-percent": ["Part (X)", "Whole (Y)"],
		"percent-change": ["Starting value (A)", "New value (B)"],
		adjust: ["Base value", "Percentage (%)"]
	}[mode];
	const handleReset = () => {
		setMode("percent-of");
		setA("20");
		setB("150");
		setAdjustOp("add");
	};
	return /* @__PURE__ */ jsxs("div", {
		className: "space-y-6",
		children: [/* @__PURE__ */ jsx(ToolPanel, {
			title: "Percentage Inputs",
			actions: /* @__PURE__ */ jsxs("div", {
				className: "flex flex-wrap gap-2",
				children: [/* @__PURE__ */ jsxs("button", {
					type: "button",
					onClick: () => {
						setMode("percent-change");
						setA("50");
						setB("75");
					},
					className: "inline-flex min-h-[40px] items-center gap-2 rounded-[10px] border border-primary/30 bg-accent-soft px-3.5 py-2 text-sm font-medium text-primary",
					children: [/* @__PURE__ */ jsx(Sparkles, {
						className: "h-4 w-4",
						"aria-hidden": "true"
					}), "Try an example"]
				}), /* @__PURE__ */ jsxs("button", {
					type: "button",
					onClick: handleReset,
					className: "inline-flex min-h-[44px] items-center gap-2 rounded-[12px] border-[1.5px] border-line bg-bg px-3.5 py-2 text-sm font-semibold text-ink hover:border-ink",
					children: [/* @__PURE__ */ jsx(RotateCcw, {
						className: "h-4 w-4",
						"aria-hidden": "true"
					}), "Reset"]
				})]
			}),
			children: /* @__PURE__ */ jsxs("div", {
				className: "space-y-4",
				children: [
					/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("span", {
						className: "mb-1.5 block text-sm font-semibold text-ink",
						children: "Mode"
					}), /* @__PURE__ */ jsx(SegmentedControl, {
						label: "Percentage mode",
						options: MODES,
						value: mode,
						onChange: setMode
					})] }),
					mode === "adjust" && /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("span", {
						className: "mb-1.5 block text-sm font-semibold text-ink",
						children: "Operation"
					}), /* @__PURE__ */ jsx(SegmentedControl, {
						label: "Adjustment operation",
						value: adjustOp,
						onChange: setAdjustOp,
						options: [{
							value: "add",
							label: "Add %"
						}, {
							value: "subtract",
							label: "Subtract %"
						}]
					})] }),
					/* @__PURE__ */ jsxs("div", {
						className: "grid gap-4 sm:grid-cols-2",
						children: [/* @__PURE__ */ jsx(Field, {
							id: idA,
							label: labels[0],
							children: /* @__PURE__ */ jsx(NumberInput, {
								id: idA,
								value: a,
								onChange: (e) => setA(e.target.value)
							})
						}), /* @__PURE__ */ jsx(Field, {
							id: idB,
							label: labels[1],
							children: /* @__PURE__ */ jsx(NumberInput, {
								id: idB,
								value: b,
								onChange: (e) => setB(e.target.value)
							})
						})]
					})
				]
			})
		}), /* @__PURE__ */ jsx(ToolPanel, {
			title: "Result",
			actions: /* @__PURE__ */ jsx(CopyButton, {
				text: result.ok ? `${result.formatted} (${result.formula})` : "",
				disabled: !result.ok,
				label: "Copy result"
			}),
			children: !result.ok ? /* @__PURE__ */ jsx(StatusMessage, {
				tone: "error",
				children: result.error
			}) : /* @__PURE__ */ jsxs("div", {
				"aria-live": "polite",
				className: "space-y-4",
				children: [/* @__PURE__ */ jsx(ResultStat, {
					label: "Calculated Value",
					value: result.formatted,
					highlight: true
				}), /* @__PURE__ */ jsx("div", {
					className: "rounded-[12px] border-[1.5px] border-line bg-bg p-4 font-mono text-sm text-ink",
					children: result.formula
				})]
			})
		})]
	});
}
export { PercentageCalculator as default };
