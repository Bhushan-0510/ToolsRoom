import { jsx, jsxs } from "react/jsx-runtime";
import { Check, Copy, Download, Upload } from "lucide-react";
import { useCallback, useEffect, useId, useRef, useState } from "react";
// src/components/tool-ui/ToolPanel.jsx
function ToolPanel({ title, actions, children, className = "" }) {
	return /* @__PURE__ */ jsxs("section", {
		className: `studio-shadow rounded-[14px] border border-ink/80 bg-surface p-5 sm:p-6 ${className}`,
		children: [(title || actions) && /* @__PURE__ */ jsxs("div", {
			className: "mb-4 flex flex-wrap items-center justify-between gap-3",
			children: [title && /* @__PURE__ */ jsx("h2", {
				className: "font-display text-base font-bold text-ink",
				children: title
			}), actions && /* @__PURE__ */ jsx("div", {
				className: "flex flex-wrap items-center gap-2",
				children: actions
			})]
		}), children]
	});
}
// src/components/tool-ui/Field.jsx
function Field({ id, label, hint, error, children, className = "" }) {
	const hintId = hint ? `${id}-hint` : void 0;
	const errorId = error ? `${id}-error` : void 0;
	return /* @__PURE__ */ jsxs("div", {
		className: `space-y-1.5 ${className}`,
		children: [
			label && /* @__PURE__ */ jsx("label", {
				htmlFor: id,
				className: "block text-sm font-semibold text-ink",
				children: label
			}),
			children,
			hint && !error && /* @__PURE__ */ jsx("p", {
				id: hintId,
				className: "text-xs text-muted",
				children: hint
			}),
			error && /* @__PURE__ */ jsx("p", {
				id: errorId,
				role: "alert",
				className: "text-xs font-medium text-error",
				children: error
			})
		]
	});
}
// src/components/tool-ui/TextArea.jsx
function TextArea({ id, value, onChange, placeholder, rows = 6, error, hint, mono = false, readOnly = false, className = "", ...rest }) {
	const describedBy = [error ? `${id}-error` : null, hint && !error ? `${id}-hint` : null].filter(Boolean).join(" ");
	return /* @__PURE__ */ jsx("textarea", {
		id,
		value,
		onChange,
		placeholder,
		rows,
		readOnly,
		"aria-invalid": error ? "true" : void 0,
		"aria-describedby": describedBy || void 0,
		className: `w-full rounded-[12px] border-[1.5px] bg-bg px-3.5 py-2.5 text-ink placeholder:text-muted ${mono ? "font-mono text-sm" : "font-sans text-base"} ${error ? "border-error" : "border-line focus:border-primary"} ${className}`,
		...rest
	});
}
// src/components/tool-ui/NumberInput.jsx
function NumberInput({ id, value, onChange, min, max, step = "any", placeholder, error, hint, className = "", ...rest }) {
	const describedBy = [error ? `${id}-error` : null, hint && !error ? `${id}-hint` : null].filter(Boolean).join(" ");
	return /* @__PURE__ */ jsx("input", {
		id,
		type: "number",
		inputMode: "decimal",
		value,
		onChange,
		min,
		max,
		step,
		placeholder,
		"aria-invalid": error ? "true" : void 0,
		"aria-describedby": describedBy || void 0,
		className: `min-h-[44px] w-full rounded-[12px] border-[1.5px] bg-bg px-3.5 py-2 font-mono text-base text-ink placeholder:text-muted ${error ? "border-error" : "border-line focus:border-primary"} ${className}`,
		...rest
	});
}
// src/components/tool-ui/SegmentedControl.jsx
function SegmentedControl({ label, options, value, onChange, className = "" }) {
	return /* @__PURE__ */ jsx("div", {
		role: "radiogroup",
		"aria-label": label,
		className: `inline-flex flex-wrap gap-1 rounded-[10px] border border-line bg-surface-muted p-1 ${className}`,
		children: options.map((opt) => {
			const selected = opt.value === value;
			return /* @__PURE__ */ jsx("button", {
				type: "button",
				role: "radio",
				"aria-checked": selected,
				onClick: () => onChange(opt.value),
				className: `min-h-[38px] rounded-[8px] px-3 py-1.5 text-sm font-medium transition-colors ${selected ? "border border-ink bg-[#191A1C] font-semibold text-[#F4F0E7]" : "border border-transparent text-muted hover:text-ink"}`,
				children: opt.label
			}, opt.value);
		})
	});
}
// src/components/tool-ui/ResultStat.jsx
function ResultStat({ label, value, sub, highlight = false, className = "" }) {
	return /* @__PURE__ */ jsxs("div", {
		className: `rounded-[10px] border p-4 ${highlight ? "border-ink bg-[#F3CF4D] text-[#191A1C]" : "border-line bg-surface-muted text-ink"} ${className}`,
		children: [
			/* @__PURE__ */ jsx("p", {
				className: `text-xs font-semibold ${highlight ? "text-[#191A1C]/85" : "text-muted"}`,
				children: label
			}),
			/* @__PURE__ */ jsx("p", {
				className: "mt-1 font-display text-2xl font-bold tabular-nums tracking-tight sm:text-3xl",
				children: value
			}),
			sub && /* @__PURE__ */ jsx("p", {
				className: `mt-1 text-xs ${highlight ? "text-[#191A1C]/80" : "text-muted"}`,
				children: sub
			})
		]
	});
}
// src/hooks/useClipboard.js
function useClipboard(timeout = 1800) {
	const [copied, setCopied] = useState(false);
	const [error, setError] = useState(null);
	const timerRef = useRef(null);
	useEffect(() => {
		return () => {
			if (timerRef.current) clearTimeout(timerRef.current);
		};
	}, []);
	return {
		copied,
		error,
		copy: useCallback(async (text) => {
			if (typeof window === "undefined") return false;
			try {
				if (navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(String(text));
				else {
					const textarea = document.createElement("textarea");
					textarea.value = String(text);
					textarea.setAttribute("readonly", "");
					textarea.style.position = "fixed";
					textarea.style.opacity = "0";
					document.body.appendChild(textarea);
					textarea.select();
					document.execCommand("copy");
					document.body.removeChild(textarea);
				}
				setCopied(true);
				setError(null);
				if (timerRef.current) clearTimeout(timerRef.current);
				timerRef.current = setTimeout(() => setCopied(false), timeout);
				return true;
			} catch (err) {
				setError(err instanceof Error ? err.message : "Copy failed");
				setCopied(false);
				return false;
			}
		}, [timeout])
	};
}
// src/components/tool-ui/CopyButton.jsx
function CopyButton({ text, label = "Copy", disabled = false, className = "" }) {
	const { copied, copy } = useClipboard();
	return /* @__PURE__ */ jsxs("button", {
		type: "button",
		disabled,
		onClick: () => copy(text),
		className: `inline-flex min-h-[40px] items-center gap-2 rounded-[10px] border px-3.5 py-2 text-sm font-medium transition-colors active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 ${copied ? "border-success bg-surface-muted text-success" : "border-line bg-surface text-ink hover:border-ink/30"} ${className}`,
		children: [copied ? /* @__PURE__ */ jsx(Check, {
			className: "h-4 w-4",
			"aria-hidden": "true"
		}) : /* @__PURE__ */ jsx(Copy, {
			className: "h-4 w-4",
			"aria-hidden": "true"
		}), /* @__PURE__ */ jsx("span", { children: copied ? "Copied" : label })]
	});
}
// src/components/tool-ui/DownloadButton.jsx
function DownloadButton({ data, filename, mimeType = "text/plain;charset=utf-8", label = "Download", disabled = false, onClick, className = "" }) {
	const handleDownload = () => {
		if (onClick) {
			onClick();
			return;
		}
		if (data == null) return;
		const blob = data instanceof Blob ? data : new Blob([data], { type: mimeType });
		const url = URL.createObjectURL(blob);
		const a = document.createElement("a");
		a.href = url;
		a.download = filename;
		document.body.appendChild(a);
		a.click();
		document.body.removeChild(a);
		setTimeout(() => URL.revokeObjectURL(url), 1e3);
	};
	return /* @__PURE__ */ jsxs("button", {
		type: "button",
		disabled,
		onClick: handleDownload,
		className: `inline-flex min-h-[44px] items-center gap-2 rounded-[12px] border-[1.5px] border-line bg-surface px-4 py-2 text-sm font-semibold text-ink transition-colors hover:border-ink disabled:cursor-not-allowed disabled:opacity-50 ${className}`,
		children: [/* @__PURE__ */ jsx(Download, {
			className: "h-4 w-4",
			"aria-hidden": "true"
		}), /* @__PURE__ */ jsx("span", { children: label })]
	});
}
// src/components/tool-ui/FileDrop.jsx
function FileDrop({ accept, label = "Drop a file here or choose from your device", hint, onFiles, className = "" }) {
	const inputId = useId();
	const [dragging, setDragging] = useState(false);
	const handleFiles = (fileList) => {
		if (fileList && fileList.length > 0) onFiles(Array.from(fileList));
	};
	return /* @__PURE__ */ jsxs("div", {
		onDragOver: (e) => {
			e.preventDefault();
			setDragging(true);
		},
		onDragLeave: () => setDragging(false),
		onDrop: (e) => {
			e.preventDefault();
			setDragging(false);
			handleFiles(e.dataTransfer.files);
		},
		className: `rounded-[12px] border border-dashed p-6 text-center transition-colors ${dragging ? "border-primary bg-accent-soft" : "border-line bg-surface-muted"} ${className}`,
		children: [
			/* @__PURE__ */ jsx("input", {
				id: inputId,
				type: "file",
				accept,
				className: "sr-only",
				onChange: (e) => {
					handleFiles(e.target.files);
					e.target.value = "";
				}
			}),
			/* @__PURE__ */ jsx(Upload, {
				className: `mx-auto h-5 w-5 ${dragging ? "text-primary" : "text-muted"}`,
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ jsx("p", {
				className: "mt-2 text-sm font-medium text-ink",
				children: label
			}),
			hint && /* @__PURE__ */ jsx("p", {
				className: "mt-1 text-xs text-muted",
				children: hint
			}),
			/* @__PURE__ */ jsx("label", {
				htmlFor: inputId,
				className: "mt-4 inline-flex min-h-[40px] cursor-pointer items-center rounded-[10px] border border-line bg-surface px-4 py-2 text-sm font-medium text-ink hover:border-ink/30",
				children: "Choose file"
			})
		]
	});
}
// src/components/tool-ui/StatusMessage.jsx
function StatusMessage({ tone = "info", children, className = "" }) {
	if (!children) return null;
	const toneClasses = {
		info: "border-line bg-bg text-ink",
		success: "border-success bg-surface text-success",
		warning: "border-warning bg-surface text-warning",
		error: "th-error-shake border-error bg-surface text-error"
	};
	return /* @__PURE__ */ jsx("div", {
		role: tone === "error" ? "alert" : "status",
		"aria-live": tone === "error" ? "assertive" : "polite",
		className: `rounded-[12px] border-[1.5px] px-4 py-3 text-sm font-medium ${toneClasses[tone] || toneClasses.info} ${className}`,
		children
	});
}
export { ResultStat as a, TextArea as c, CopyButton as i, Field as l, FileDrop as n, SegmentedControl as o, DownloadButton as r, NumberInput as s, StatusMessage as t, ToolPanel as u };
