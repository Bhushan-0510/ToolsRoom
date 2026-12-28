import { jsx, jsxs } from "react/jsx-runtime";
import "./SegmentedControl-CWmGR3wq.js";
import { AlertCircle, Check, Copy, Download, Loader2, Upload } from "lucide-react";
import { AnimatePresence, m } from "motion/react";
import { useCallback, useEffect, useId, useRef, useState } from "react";
// src/components/tool-ui/ToolPanel.jsx
function ToolPanel({ title, actions, children, className = "" }) {
	return /* @__PURE__ */ jsxs("section", {
		className: `studio-shadow rounded-[16px] border border-line-strong bg-surface p-5 sm:p-6 ${className}`,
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
		className: `w-full rounded-[12px] border-[1.5px] bg-bg px-3.5 py-2.5 text-ink placeholder:text-muted ${mono ? "font-mono text-sm" : "font-sans text-base"} ${error ? "border-error" : "border-line-strong focus:border-primary"} ${className}`,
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
		className: `min-h-[44px] w-full rounded-[12px] border-[1.5px] bg-bg px-3.5 py-2 font-mono text-base text-ink placeholder:text-muted ${error ? "border-error" : "border-line-strong focus:border-primary"} ${className}`,
		...rest
	});
}
// src/components/tool-ui/ResultStat.jsx
function ResultStat({ label, value, sub, highlight = false, className = "" }) {
	return /* @__PURE__ */ jsxs("div", {
		className: `rounded-[12px] border p-4 ${highlight ? "border-primary/40 bg-accent-soft text-ink" : "border-line bg-surface-muted text-ink"} ${className}`,
		children: [
			/* @__PURE__ */ jsx("p", {
				className: `text-xs font-semibold ${highlight ? "text-primary" : "text-muted"}`,
				children: label
			}),
			/* @__PURE__ */ jsx("p", {
				className: "mt-1 font-display text-2xl font-bold tabular-nums tracking-tight sm:text-3xl",
				children: value
			}),
			sub && /* @__PURE__ */ jsx("p", {
				className: "mt-1 text-xs text-muted",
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
		className: `th-btn inline-flex min-h-[40px] items-center gap-2 rounded-[8px] border px-3.5 py-2 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-50 ${copied ? "border-success/40 bg-surface-muted text-success" : "border-line bg-surface text-ink hover:border-line-strong"} ${className}`,
		children: [/* @__PURE__ */ jsx(AnimatePresence, {
			mode: "wait",
			initial: false,
			children: copied ? /* @__PURE__ */ jsx(m.span, {
				initial: {
					opacity: 0,
					scale: .7,
					rotate: -12
				},
				animate: {
					opacity: 1,
					scale: 1,
					rotate: 0
				},
				exit: {
					opacity: 0,
					scale: .7
				},
				transition: {
					duration: .16,
					ease: [
						.23,
						1,
						.32,
						1
					]
				},
				className: "inline-flex",
				children: /* @__PURE__ */ jsx(Check, {
					className: "h-4 w-4",
					strokeWidth: 1.75,
					"aria-hidden": "true"
				})
			}, "check") : /* @__PURE__ */ jsx(m.span, {
				initial: {
					opacity: 0,
					scale: .8
				},
				animate: {
					opacity: 1,
					scale: 1
				},
				exit: {
					opacity: 0,
					scale: .8
				},
				transition: {
					duration: .14,
					ease: [
						.23,
						1,
						.32,
						1
					]
				},
				className: "inline-flex",
				children: /* @__PURE__ */ jsx(Copy, {
					className: "h-4 w-4 text-muted",
					strokeWidth: 1.5,
					"aria-hidden": "true"
				})
			}, "copy")
		}), /* @__PURE__ */ jsx("span", { children: copied ? "Copied" : label })]
	});
}
// src/components/tool-ui/DownloadButton.jsx
function DownloadButton({ data, filename, mimeType = "text/plain;charset=utf-8", label = "Download", disabled = false, onClick, className = "" }) {
	const [phase, setPhase] = useState("idle");
	const timerRef = useRef(null);
	useEffect(() => {
		return () => {
			if (timerRef.current) clearTimeout(timerRef.current);
		};
	}, []);
	const handleDownload = () => {
		if (phase !== "idle") return;
		setPhase("saving");
		try {
			if (onClick) onClick();
			else if (data != null) {
				const blob = data instanceof Blob ? data : new Blob([data], { type: mimeType });
				const url = URL.createObjectURL(blob);
				const a = document.createElement("a");
				a.href = url;
				a.download = filename;
				document.body.appendChild(a);
				a.click();
				document.body.removeChild(a);
				setTimeout(() => URL.revokeObjectURL(url), 1e3);
			} else throw new Error("No data to download");
			timerRef.current = setTimeout(() => {
				setPhase("saved");
				timerRef.current = setTimeout(() => {
					setPhase("idle");
				}, 1500);
			}, 220);
		} catch {
			setPhase("error");
			timerRef.current = setTimeout(() => {
				setPhase("idle");
			}, 1800);
		}
	};
	return /* @__PURE__ */ jsxs("button", {
		type: "button",
		disabled,
		onClick: handleDownload,
		className: `th-btn inline-flex min-h-[40px] items-center gap-2 rounded-[10px] border px-4 py-2 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-50 ${phase === "saved" ? "border-success/40 bg-surface-muted text-success" : phase === "error" ? "th-error-shake border-error/50 bg-surface-muted text-error" : "border-line bg-surface text-ink hover:border-ink"} ${className}`,
		children: [/* @__PURE__ */ jsx(AnimatePresence, {
			mode: "wait",
			initial: false,
			children: phase === "saving" ? /* @__PURE__ */ jsx(m.span, {
				initial: {
					opacity: 0,
					scale: .8
				},
				animate: {
					opacity: 1,
					scale: 1
				},
				exit: {
					opacity: 0,
					scale: .8
				},
				transition: { duration: .14 },
				className: "inline-flex",
				children: /* @__PURE__ */ jsx(Loader2, {
					className: "h-4 w-4 animate-spin text-primary",
					strokeWidth: 1.75,
					"aria-hidden": "true"
				})
			}, "saving") : phase === "saved" ? /* @__PURE__ */ jsx(m.span, {
				initial: {
					opacity: 0,
					scale: .7,
					rotate: -10
				},
				animate: {
					opacity: 1,
					scale: 1,
					rotate: 0
				},
				exit: {
					opacity: 0,
					scale: .7
				},
				transition: {
					duration: .18,
					ease: [
						.23,
						1,
						.32,
						1
					]
				},
				className: "inline-flex",
				children: /* @__PURE__ */ jsx(Check, {
					className: "h-4 w-4",
					strokeWidth: 1.75,
					"aria-hidden": "true"
				})
			}, "saved") : phase === "error" ? /* @__PURE__ */ jsx(m.span, {
				initial: {
					opacity: 0,
					scale: .8
				},
				animate: {
					opacity: 1,
					scale: 1
				},
				exit: {
					opacity: 0,
					scale: .8
				},
				transition: { duration: .14 },
				className: "inline-flex",
				children: /* @__PURE__ */ jsx(AlertCircle, {
					className: "h-4 w-4",
					strokeWidth: 1.75,
					"aria-hidden": "true"
				})
			}, "error") : /* @__PURE__ */ jsx(m.span, {
				initial: {
					opacity: 0,
					scale: .8
				},
				animate: {
					opacity: 1,
					scale: 1
				},
				exit: {
					opacity: 0,
					scale: .8
				},
				transition: { duration: .14 },
				className: "inline-flex",
				children: /* @__PURE__ */ jsx(Download, {
					className: "h-4 w-4 text-muted",
					strokeWidth: 1.5,
					"aria-hidden": "true"
				})
			}, "idle")
		}), /* @__PURE__ */ jsx("span", { children: phase === "saving" ? "Saving…" : phase === "saved" ? "Saved" : phase === "error" ? "Failed" : label })]
	});
}
// src/components/tool-ui/FileDrop.jsx
function FileDrop({ accept, label = "Drop a file here or choose from your device", hint, onFiles, className = "" }) {
	const inputId = useId();
	const [dragging, setDragging] = useState(false);
	const handleFiles = (fileList) => {
		if (fileList && fileList.length > 0) onFiles(Array.from(fileList));
	};
	return /* @__PURE__ */ jsxs(m.div, {
		animate: dragging ? {
			scale: 1.015,
			y: -2
		} : {
			scale: 1,
			y: 0
		},
		transition: {
			type: "spring",
			stiffness: 380,
			damping: 24
		},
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
		className: `rounded-[12px] border border-dashed p-6 text-center transition-colors duration-150 ${dragging ? "border-primary bg-accent-soft" : "border-line-strong bg-surface-muted/70"} ${className}`,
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
			/* @__PURE__ */ jsx(m.div, {
				animate: dragging ? {
					y: -3,
					scale: 1.08
				} : {
					y: 0,
					scale: 1
				},
				transition: {
					type: "spring",
					stiffness: 420,
					damping: 22
				},
				className: "inline-flex",
				children: /* @__PURE__ */ jsx(Upload, {
					className: `mx-auto h-5 w-5 ${dragging ? "text-primary" : "text-muted"}`,
					strokeWidth: 1.5,
					"aria-hidden": "true"
				})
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
				className: "th-btn mt-4 inline-flex min-h-[40px] cursor-pointer items-center rounded-[8px] border border-line bg-surface px-4 py-2 text-sm font-medium text-ink hover:border-line-strong",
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
export { ResultStat as a, Field as c, CopyButton as i, ToolPanel as l, FileDrop as n, NumberInput as o, DownloadButton as r, TextArea as s, StatusMessage as t };
