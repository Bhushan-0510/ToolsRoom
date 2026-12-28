import { useId, useState } from "react";
import { RefreshCw } from "lucide-react";
import { c as Field, i as CopyButton, l as ToolPanel, o as NumberInput, r as DownloadButton, t as StatusMessage } from "./tool-ui-V0-UtKbT.js";
import { jsx, jsxs } from "react/jsx-runtime";
// src/tools/developer/uuid-generator/logic.js
function isCryptoUuidAvailable() {
	return typeof globalThis !== "undefined" && typeof globalThis.crypto !== "undefined" && typeof globalThis.crypto.randomUUID === "function";
}
function generateUuids({ count = 5, uppercase = false, noHyphens = false } = {}) {
	if (!isCryptoUuidAvailable()) return {
		ok: false,
		error: "crypto.randomUUID() is unavailable in this browser context (requires a secure context).",
		values: []
	};
	const num = Number(count);
	if (!Number.isInteger(num) || num < 1 || num > 1e3) return {
		ok: false,
		error: "Count must be a whole number between 1 and 1000.",
		values: []
	};
	const values = [];
	for (let i = 0; i < num; i++) {
		let uuid = globalThis.crypto.randomUUID();
		if (noHyphens) uuid = uuid.replace(/-/g, "");
		if (uppercase) uuid = uuid.toUpperCase();
		values.push(uuid);
	}
	return {
		ok: true,
		values
	};
}
// src/tools/developer/uuid-generator/index.jsx
function UuidGenerator() {
	const countId = useId();
	const [count, setCount] = useState("5");
	const [uppercase, setUppercase] = useState(false);
	const [noHyphens, setNoHyphens] = useState(false);
	const [result, setResult] = useState(() => generateUuids({
		count: 5,
		uppercase: false,
		noHyphens: false
	}));
	const regenerate = (nextCount = count, nextUpper = uppercase, nextNoHyphens = noHyphens) => {
		setResult(generateUuids({
			count: Number(nextCount),
			uppercase: nextUpper,
			noHyphens: nextNoHyphens
		}));
	};
	const allText = result.ok ? result.values.join("\n") : "";
	return /* @__PURE__ */ jsxs("div", {
		className: "space-y-6",
		children: [/* @__PURE__ */ jsx(ToolPanel, {
			title: "Options",
			actions: /* @__PURE__ */ jsxs("button", {
				type: "button",
				onClick: () => regenerate(),
				className: "th-btn inline-flex min-h-[44px] items-center gap-2 rounded-[12px] border border-primary/30 bg-primary px-4 py-2 text-sm font-semibold text-[#FAF8F4] dark:text-[#0A0E0D]",
				children: [/* @__PURE__ */ jsx(RefreshCw, {
					className: "h-4 w-4",
					"aria-hidden": "true"
				}), "Generate"]
			}),
			children: /* @__PURE__ */ jsxs("div", {
				className: "grid gap-4 sm:grid-cols-3 sm:items-end",
				children: [
					/* @__PURE__ */ jsx(Field, {
						id: countId,
						label: "Count (1–1000)",
						error: !result.ok ? result.error : void 0,
						children: /* @__PURE__ */ jsx(NumberInput, {
							id: countId,
							value: count,
							min: "1",
							max: "1000",
							step: "1",
							onChange: (e) => {
								setCount(e.target.value);
								regenerate(e.target.value, uppercase, noHyphens);
							},
							error: !result.ok ? result.error : void 0
						})
					}),
					/* @__PURE__ */ jsxs("label", {
						className: "flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-[12px] border-[1.5px] border-line bg-bg px-4 py-2 text-sm font-semibold",
						children: [/* @__PURE__ */ jsx("input", {
							type: "checkbox",
							checked: uppercase,
							onChange: (e) => {
								setUppercase(e.target.checked);
								regenerate(count, e.target.checked, noHyphens);
							},
							className: "h-4 w-4 accent-primary"
						}), "Uppercase"]
					}),
					/* @__PURE__ */ jsxs("label", {
						className: "flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-[12px] border-[1.5px] border-line bg-bg px-4 py-2 text-sm font-semibold",
						children: [/* @__PURE__ */ jsx("input", {
							type: "checkbox",
							checked: noHyphens,
							onChange: (e) => {
								setNoHyphens(e.target.checked);
								regenerate(count, uppercase, e.target.checked);
							},
							className: "h-4 w-4 accent-primary"
						}), "Remove hyphens"]
					})
				]
			})
		}), /* @__PURE__ */ jsx(ToolPanel, {
			title: "Generated UUIDs (v4)",
			actions: /* @__PURE__ */ jsxs("div", {
				className: "flex flex-wrap gap-2",
				children: [/* @__PURE__ */ jsx(CopyButton, {
					text: allText,
					disabled: !result.ok || result.values.length === 0,
					label: "Copy all"
				}), /* @__PURE__ */ jsx(DownloadButton, {
					data: allText,
					filename: "uuids.txt",
					disabled: !result.ok || result.values.length === 0
				})]
			}),
			children: !result.ok ? /* @__PURE__ */ jsx(StatusMessage, {
				tone: "error",
				children: result.error
			}) : /* @__PURE__ */ jsx("ul", {
				"aria-live": "polite",
				className: "max-h-96 space-y-2 overflow-y-auto pr-1",
				children: result.values.map((uuid, idx) => /* @__PURE__ */ jsxs("li", {
					className: "flex items-center justify-between gap-3 rounded-[12px] border-[1.5px] border-line bg-bg px-3.5 py-2",
					children: [/* @__PURE__ */ jsx("code", {
						className: "truncate font-mono text-sm text-ink",
						children: uuid
					}), /* @__PURE__ */ jsx(CopyButton, {
						text: uuid,
						label: "Copy"
					})]
				}, `${idx}-${uuid}`))
			})
		})]
	});
}
export { UuidGenerator as default };
