import { useEffect, useId, useRef, useState } from "react";
import { RotateCcw, Sparkles } from "lucide-react";
import { r as useSmartPayload } from "./useSmartPayload-Cve4fJAI.js";
import { c as Field, i as CopyButton, l as ToolPanel, n as FileDrop, r as DownloadButton, s as TextArea, t as StatusMessage } from "./tool-ui-V0-UtKbT.js";
import { t as SegmentedControl } from "./SegmentedControl-CWmGR3wq.js";
import { parse, printParseErrorCode } from "jsonc-parser";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
function offsetToLineCol(text, offset) {
	let line = 1;
	let col = 1;
	for (let i = 0; i < offset && i < text.length; i++) if (text[i] === "\n") {
		line++;
		col = 1;
	} else col++;
	return {
		line,
		column: col
	};
}
function hasUnsafeIntegerLiteral(text) {
	const intMatches = text.match(/(?<=[:,[\s]|^)-?\d{16,}(?=[,\]}\s]|$)/gm);
	if (!intMatches) return false;
	for (const token of intMatches) try {
		const bi = BigInt(token);
		if (bi > BigInt(Number.MAX_SAFE_INTEGER) || bi < BigInt(Number.MIN_SAFE_INTEGER)) return true;
	} catch {}
	return false;
}
function processJson(input, { mode = "format", indent = "2" } = {}) {
	if (typeof input !== "string" || !input.trim()) return {
		ok: false,
		error: "Paste JSON or open a .json file to validate or format."
	};
	const byteSize = new TextEncoder().encode(input).length;
	if (byteSize > 5242880) return {
		ok: false,
		error: "Input exceeds the 5 MB limit. Split the file into smaller chunks."
	};
	const errors = [];
	const parsed = parse(input, errors, {
		disallowComments: true,
		allowTrailingComma: false
	});
	if (errors.length > 0) {
		const first = errors[0];
		const { line, column } = offsetToLineCol(input, first.offset);
		return {
			ok: false,
			error: `Invalid JSON (${printParseErrorCode(first.error)}) at line ${line}, column ${column}.`,
			line,
			column
		};
	}
	const unsafeIntegerWarning = hasUnsafeIntegerLiteral(input);
	let output;
	if (mode === "minify") output = JSON.stringify(parsed);
	else output = JSON.stringify(parsed, null, indent === "tab" ? "	" : indent === "4" ? 4 : 2);
	return {
		ok: true,
		output,
		unsafeIntegerWarning,
		byteSize
	};
}
// src/tools/developer/json-formatter/index.jsx
function JsonFormatter() {
	const inputId = useId();
	const outputId = useId();
	const { consumeSmartPayload } = useSmartPayload();
	const [initialPayload] = useState(() => consumeSmartPayload("json-formatter")?.value ?? "{\n  \"tool\": \"ToolsRoom\",\n  \"local\": true\n}");
	const [input, setInput] = useState(initialPayload);
	const [mode, setMode] = useState("format");
	const [indent, setIndent] = useState("2");
	const [result, setResult] = useState(() => processJson(initialPayload, {
		mode: "format",
		indent: "2"
	}));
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
		if (byteSize > 5242880) {
			setResult({
				ok: false,
				error: "Input exceeds the 5 MB limit. Split the file into smaller chunks."
			});
			return;
		}
		if (byteSize > 1048576 && typeof Worker !== "undefined") {
			setBusy(true);
			if (!workerRef.current) workerRef.current = new Worker(new URL("./worker.js", import.meta.url), { type: "module" });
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
				options: {
					mode: nextMode,
					indent: nextIndent
				}
			});
		} else setResult(processJson(nextInput, {
			mode: nextMode,
			indent: nextIndent
		}));
	};
	const handleFiles = async (files) => {
		const file = files[0];
		if (!file) return;
		if (file.size > 5242880) {
			setResult({
				ok: false,
				error: "File exceeds the 5 MB limit."
			});
			return;
		}
		const text = await file.text();
		setInput(text);
		runProcess(text, mode, indent);
	};
	return /* @__PURE__ */ jsxs("div", {
		className: "space-y-6",
		children: [/* @__PURE__ */ jsx(ToolPanel, {
			title: "JSON Input",
			actions: /* @__PURE__ */ jsxs("div", {
				className: "flex flex-wrap gap-2",
				children: [/* @__PURE__ */ jsxs("button", {
					type: "button",
					onClick: () => {
						const sample = "{\"name\":\"ToolsRoom\",\"local\":true,\"items\":[1,2,3]}";
						setInput(sample);
						runProcess(sample, mode, indent);
					},
					className: "inline-flex min-h-[40px] items-center gap-2 rounded-[10px] border border-primary/30 bg-accent-soft px-3.5 py-2 text-sm font-medium text-primary",
					children: [/* @__PURE__ */ jsx(Sparkles, {
						className: "h-4 w-4",
						"aria-hidden": "true"
					}), "Try an example"]
				}), /* @__PURE__ */ jsxs("button", {
					type: "button",
					onClick: () => {
						setInput("");
						setResult({
							ok: false,
							error: "Paste JSON or open a .json file to validate or format."
						});
					},
					className: "inline-flex min-h-[44px] items-center gap-2 rounded-[12px] border-[1.5px] border-line bg-bg px-3.5 py-2 text-sm font-semibold text-ink hover:border-ink",
					children: [/* @__PURE__ */ jsx(RotateCcw, {
						className: "h-4 w-4",
						"aria-hidden": "true"
					}), "Clear"]
				})]
			}),
			children: /* @__PURE__ */ jsxs("div", {
				className: "space-y-4",
				children: [
					/* @__PURE__ */ jsxs("div", {
						className: "flex flex-wrap items-center gap-4",
						children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("span", {
							className: "mb-1.5 block text-sm font-semibold text-ink",
							children: "Action"
						}), /* @__PURE__ */ jsx(SegmentedControl, {
							label: "JSON action",
							value: mode,
							onChange: (m) => {
								setMode(m);
								runProcess(input, m, indent);
							},
							options: [{
								value: "format",
								label: "Format"
							}, {
								value: "minify",
								label: "Minify"
							}]
						})] }), mode === "format" && /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("span", {
							className: "mb-1.5 block text-sm font-semibold text-ink",
							children: "Indentation"
						}), /* @__PURE__ */ jsx(SegmentedControl, {
							label: "Indentation",
							value: indent,
							onChange: (ind) => {
								setIndent(ind);
								runProcess(input, mode, ind);
							},
							options: [
								{
									value: "2",
									label: "2 spaces"
								},
								{
									value: "4",
									label: "4 spaces"
								},
								{
									value: "tab",
									label: "Tab"
								}
							]
						})] })]
					}),
					/* @__PURE__ */ jsx(Field, {
						id: inputId,
						label: "Paste JSON",
						children: /* @__PURE__ */ jsx(TextArea, {
							id: inputId,
							value: input,
							onChange: (e) => {
								const val = e.target.value;
								setInput(val);
								runProcess(val, mode, indent);
							},
							rows: 8,
							mono: true,
							placeholder: "{\"key\": \"value\"}"
						})
					}),
					/* @__PURE__ */ jsx(FileDrop, {
						accept: ".json,application/json",
						label: "Or drop a .json file (up to 5 MB)",
						hint: "Files over 1 MB are processed in a background Web Worker.",
						onFiles: handleFiles
					})
				]
			})
		}), /* @__PURE__ */ jsx(ToolPanel, {
			title: "Validation & Output",
			actions: /* @__PURE__ */ jsxs("div", {
				className: "flex flex-wrap gap-2",
				children: [/* @__PURE__ */ jsx(CopyButton, {
					text: result.ok ? result.output : "",
					disabled: !result.ok
				}), /* @__PURE__ */ jsx(DownloadButton, {
					data: result.ok ? result.output : "",
					filename: mode === "minify" ? "minified.json" : "formatted.json",
					mimeType: "application/json;charset=utf-8",
					disabled: !result.ok
				})]
			}),
			children: /* @__PURE__ */ jsxs("div", {
				className: "space-y-4",
				children: [
					busy && /* @__PURE__ */ jsx(StatusMessage, {
						tone: "info",
						children: "Processing in worker…"
					}),
					!busy && !result.ok && /* @__PURE__ */ jsx(StatusMessage, {
						tone: "error",
						children: result.error
					}),
					!busy && result.ok && /* @__PURE__ */ jsxs(Fragment, { children: [
						/* @__PURE__ */ jsx(StatusMessage, {
							tone: "success",
							children: "Valid strict JSON."
						}),
						result.unsafeIntegerWarning && /* @__PURE__ */ jsx(StatusMessage, {
							tone: "warning",
							children: "Warning: An integer in this JSON exceeds Number.MAX_SAFE_INTEGER. Reformatting via standard JSON.parse/stringify may alter its precision."
						}),
						/* @__PURE__ */ jsx(Field, {
							id: outputId,
							label: `Formatted output (${result.output.split("\n").length} lines · ${result.byteSize} bytes)`,
							children: /* @__PURE__ */ jsx(TextArea, {
								id: outputId,
								value: result.output,
								readOnly: true,
								rows: 10,
								mono: true,
								className: "bg-surface-muted text-ink border-line"
							})
						})
					] })
				]
			})
		})]
	});
}
export { JsonFormatter as default };
