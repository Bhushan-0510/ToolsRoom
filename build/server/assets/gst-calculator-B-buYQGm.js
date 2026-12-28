import { useId, useMemo, useState } from "react";
import { RotateCcw, Sparkles } from "lucide-react";
import { a as ResultStat, c as Field, i as CopyButton, l as ToolPanel, o as NumberInput, t as StatusMessage } from "./tool-ui-V0-UtKbT.js";
import { t as SegmentedControl } from "./SegmentedControl-CWmGR3wq.js";
import { jsx, jsxs } from "react/jsx-runtime";
// src/tools/calculators/gst-calculator/logic.js
function formatInrFromPaise(paise) {
	const rupees = paise / 100;
	return new Intl.NumberFormat("en-IN", {
		style: "currency",
		currency: "INR",
		minimumFractionDigits: 2,
		maximumFractionDigits: 2
	}).format(rupees);
}
function calculateGst({ amount, rate, mode = "add", supplyType = "intra" }) {
	const rawAmount = typeof amount === "string" ? amount.trim() : String(amount ?? "");
	const rawRate = typeof rate === "string" ? rate.trim() : String(rate ?? "");
	if (rawAmount === "") return {
		ok: false,
		error: "Enter an amount to calculate GST."
	};
	const numAmount = Number(rawAmount);
	if (!Number.isFinite(numAmount) || numAmount < 0) return {
		ok: false,
		error: "Amount must be a non-negative number."
	};
	if (rawRate === "") return {
		ok: false,
		error: "Enter a GST rate between 0% and 100%."
	};
	const numRate = Number(rawRate);
	if (!Number.isFinite(numRate) || numRate < 0 || numRate > 100) return {
		ok: false,
		error: "GST rate must be between 0 and 100."
	};
	const inputPaise = Math.round(numAmount * 100);
	let basePaise;
	let taxPaise;
	let totalPaise;
	if (mode === "remove") {
		totalPaise = inputPaise;
		basePaise = Math.round(totalPaise * 100 / (100 + numRate));
		taxPaise = totalPaise - basePaise;
	} else {
		basePaise = inputPaise;
		taxPaise = Math.round(basePaise * numRate / 100);
		totalPaise = basePaise + taxPaise;
	}
	let cgstPaise = 0;
	let sgstPaise = 0;
	let igstPaise = 0;
	if (supplyType === "inter") igstPaise = taxPaise;
	else {
		cgstPaise = Math.floor(taxPaise / 2);
		sgstPaise = taxPaise - cgstPaise;
	}
	return {
		ok: true,
		mode,
		supplyType,
		rate: numRate,
		basePaise,
		taxPaise,
		totalPaise,
		cgstPaise,
		sgstPaise,
		igstPaise,
		formatted: {
			base: formatInrFromPaise(basePaise),
			tax: formatInrFromPaise(taxPaise),
			total: formatInrFromPaise(totalPaise),
			cgst: formatInrFromPaise(cgstPaise),
			sgst: formatInrFromPaise(sgstPaise),
			igst: formatInrFromPaise(igstPaise)
		}
	};
}
// src/tools/calculators/gst-calculator/index.jsx
var PRESET_RATES = [
	5,
	18,
	40
];
function GstCalculator() {
	const amountId = useId();
	const customRateId = useId();
	const [amount, setAmount] = useState("1000");
	const [mode, setMode] = useState("add");
	const [rate, setRate] = useState("18");
	const [supplyType, setSupplyType] = useState("intra");
	const result = useMemo(() => calculateGst({
		amount,
		rate,
		mode,
		supplyType
	}), [
		amount,
		rate,
		mode,
		supplyType
	]);
	const summaryText = result.ok ? [
		`Mode: ${mode === "add" ? "Add GST" : "Remove GST"} (${result.rate}%)`,
		`Base Amount: ${result.formatted.base}`,
		supplyType === "inter" ? `IGST (${result.rate}%): ${result.formatted.igst}` : `CGST (${result.rate / 2}%): ${result.formatted.cgst}\nSGST (${result.rate / 2}%): ${result.formatted.sgst}`,
		`Total GST: ${result.formatted.tax}`,
		`Total Amount: ${result.formatted.total}`
	].join("\n") : "";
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
	return /* @__PURE__ */ jsxs("div", {
		className: "space-y-6",
		children: [/* @__PURE__ */ jsxs(ToolPanel, {
			title: "GST Inputs",
			actions: /* @__PURE__ */ jsxs("div", {
				className: "flex flex-wrap gap-2",
				children: [/* @__PURE__ */ jsxs("button", {
					type: "button",
					onClick: handleExample,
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
			children: [/* @__PURE__ */ jsxs("div", {
				className: "grid gap-5 sm:grid-cols-2",
				children: [/* @__PURE__ */ jsx(Field, {
					id: amountId,
					label: mode === "add" ? "Base Amount (INR)" : "Total Inclusive Amount (INR)",
					error: !result.ok && result.error.includes("Amount") ? result.error : void 0,
					children: /* @__PURE__ */ jsx(NumberInput, {
						id: amountId,
						value: amount,
						onChange: (e) => setAmount(e.target.value),
						min: "0",
						step: "0.01",
						placeholder: "1000",
						error: !result.ok && result.error.includes("Amount") ? result.error : void 0
					})
				}), /* @__PURE__ */ jsxs("div", {
					className: "space-y-1.5",
					children: [/* @__PURE__ */ jsx("span", {
						className: "block text-sm font-semibold text-ink",
						children: "Calculation Mode"
					}), /* @__PURE__ */ jsx(SegmentedControl, {
						label: "Calculation mode",
						value: mode,
						onChange: setMode,
						options: [{
							value: "add",
							label: "Add GST"
						}, {
							value: "remove",
							label: "Remove GST"
						}]
					})]
				})]
			}), /* @__PURE__ */ jsxs("div", {
				className: "mt-5 grid gap-5 sm:grid-cols-2",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "space-y-2",
					children: [
						/* @__PURE__ */ jsx("span", {
							className: "block text-sm font-semibold text-ink",
							children: "GST Rate (%)"
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [PRESET_RATES.map((preset) => {
								const active = Number(rate) === preset && rate.trim() !== "";
								return /* @__PURE__ */ jsxs("button", {
									type: "button",
									"aria-pressed": active,
									onClick: () => setRate(String(preset)),
									className: `min-h-[40px] rounded-[10px] border px-4 py-2 font-mono text-sm font-medium ${active ? "border-primary/40 bg-accent-soft text-primary" : "border-line bg-surface-muted text-ink hover:border-ink/30"}`,
									children: [preset, "%"]
								}, preset);
							}), /* @__PURE__ */ jsxs("div", {
								className: "w-28",
								children: [/* @__PURE__ */ jsx("label", {
									htmlFor: customRateId,
									className: "sr-only",
									children: "Custom GST rate percentage"
								}), /* @__PURE__ */ jsx(NumberInput, {
									id: customRateId,
									value: rate,
									onChange: (e) => setRate(e.target.value),
									min: "0",
									max: "100",
									step: "0.1",
									placeholder: "Custom",
									error: !result.ok && result.error.includes("rate") ? result.error : void 0
								})]
							})]
						}),
						!result.ok && result.error.includes("rate") && /* @__PURE__ */ jsx("p", {
							role: "alert",
							className: "text-xs font-medium text-error",
							children: result.error
						})
					]
				}), /* @__PURE__ */ jsxs("div", {
					className: "space-y-1.5",
					children: [/* @__PURE__ */ jsx("span", {
						className: "block text-sm font-semibold text-ink",
						children: "Supply Type"
					}), /* @__PURE__ */ jsx(SegmentedControl, {
						label: "Supply type",
						value: supplyType,
						onChange: setSupplyType,
						options: [{
							value: "intra",
							label: "Intra-state (CGST + SGST)"
						}, {
							value: "inter",
							label: "Inter-state (IGST)"
						}]
					})]
				})]
			})]
		}), /* @__PURE__ */ jsx(ToolPanel, {
			title: "Tax Breakdown",
			actions: /* @__PURE__ */ jsx(CopyButton, {
				text: summaryText,
				disabled: !result.ok,
				label: "Copy breakdown"
			}),
			children: !result.ok ? /* @__PURE__ */ jsx(StatusMessage, {
				tone: "error",
				children: result.error
			}) : /* @__PURE__ */ jsxs("div", {
				"aria-live": "polite",
				className: "space-y-4",
				children: [
					/* @__PURE__ */ jsxs("div", {
						className: "grid gap-3 sm:grid-cols-3",
						children: [
							/* @__PURE__ */ jsx(ResultStat, {
								label: "Base Amount",
								value: result.formatted.base
							}),
							/* @__PURE__ */ jsx(ResultStat, {
								label: `Total GST (${result.rate}%)`,
								value: result.formatted.tax
							}),
							/* @__PURE__ */ jsx(ResultStat, {
								label: "Total Amount",
								value: result.formatted.total,
								highlight: true
							})
						]
					}),
					supplyType === "inter" ? /* @__PURE__ */ jsx("div", {
						className: "grid gap-3 sm:grid-cols-1",
						children: /* @__PURE__ */ jsx(ResultStat, {
							label: `IGST (${result.rate}%)`,
							value: result.formatted.igst,
							sub: "Inter-state supply"
						})
					}) : /* @__PURE__ */ jsxs("div", {
						className: "grid gap-3 sm:grid-cols-2",
						children: [/* @__PURE__ */ jsx(ResultStat, {
							label: `CGST (${result.rate / 2}%)`,
							value: result.formatted.cgst,
							sub: "Central tax"
						}), /* @__PURE__ */ jsx(ResultStat, {
							label: `SGST (${result.rate / 2}%)`,
							value: result.formatted.sgst,
							sub: "State tax"
						})]
					}),
					/* @__PURE__ */ jsx(StatusMessage, {
						tone: "info",
						children: "Computed in integer paise. Some goods and services use other GST slabs or exemptions—always verify the applicable rate."
					})
				]
			})
		})]
	});
}
export { GstCalculator as default };
