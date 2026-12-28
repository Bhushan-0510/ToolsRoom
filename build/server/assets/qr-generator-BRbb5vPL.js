import { useEffect, useId, useMemo, useRef, useState } from "react";
import { RotateCcw, Sparkles } from "lucide-react";
import { r as useSmartPayload } from "./useSmartPayload-Cve4fJAI.js";
import { c as Field, i as CopyButton, l as ToolPanel, o as NumberInput, r as DownloadButton, s as TextArea, t as StatusMessage } from "./tool-ui-V0-UtKbT.js";
import { t as SegmentedControl } from "./SegmentedControl-CWmGR3wq.js";
import { encode } from "uqr";
import { jsx, jsxs } from "react/jsx-runtime";
// src/tools/everyday/qr-generator/logic.js
function hexToRgb(hex) {
	const clean = (hex || "").replace(/^#/, "");
	if (!/^[0-9a-fA-F]{6}$/.test(clean)) return null;
	return {
		r: parseInt(clean.slice(0, 2), 16),
		g: parseInt(clean.slice(2, 4), 16),
		b: parseInt(clean.slice(4, 6), 16)
	};
}
function relativeLuminance({ r, g, b }) {
	const [rs, gs, bs] = [
		r,
		g,
		b
	].map((c) => {
		const s = c / 255;
		return s <= .03928 ? s / 12.92 : ((s + .055) / 1.055) ** 2.4;
	});
	return .2126 * rs + .7152 * gs + .0722 * bs;
}
function analyzeContrast(fgHex, bgHex) {
	const fg = hexToRgb(fgHex);
	const bg = hexToRgb(bgHex);
	if (!fg || !bg) return {
		lowContrast: false,
		inverted: false,
		ratio: 21
	};
	const lFg = relativeLuminance(fg);
	const lBg = relativeLuminance(bg);
	const lighter = Math.max(lFg, lBg);
	const darker = Math.min(lFg, lBg);
	const ratio = (lighter + .05) / (darker + .05);
	return {
		ratio,
		lowContrast: ratio < 3,
		inverted: lFg > lBg
	};
}
function buildQrMatrix(text, { ecc = "M", margin = 4 } = {}) {
	if (typeof text !== "string" || !text.trim()) return {
		ok: false,
		error: "Enter text or a URL to generate a QR code."
	};
	const safeMargin = Math.max(4, Number(margin) || 4);
	try {
		const qr = encode(text, { ecc });
		return {
			ok: true,
			size: qr.size,
			data: qr.data,
			margin: safeMargin,
			totalModules: qr.size + safeMargin * 2
		};
	} catch {
		return {
			ok: false,
			error: "Input exceeds QR code capacity for this error correction level. Shorten the text or lower error correction to L."
		};
	}
}
function buildQrSvg(matrix, { pixelSize = 256, fgColor = "#17161D", bgColor = "#FFFFFF" } = {}) {
	const { size, data, margin, totalModules } = matrix;
	const rects = [];
	for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) if (data[y][x]) rects.push(`<rect x="${x + margin}" y="${y + margin}" width="1" height="1"/>`);
	return [
		`<svg xmlns="http://www.w3.org/2000/svg" width="${pixelSize}" height="${pixelSize}" viewBox="0 0 ${totalModules} ${totalModules}" shape-rendering="crispEdges" role="img" aria-label="QR code">`,
		`<rect width="100%" height="100%" fill="${bgColor}"/>`,
		`<g fill="${fgColor}">${rects.join("")}</g>`,
		`</svg>`
	].join("");
}
// src/tools/everyday/qr-generator/index.jsx
var ECC_OPTIONS = [
	{
		value: "L",
		label: "L (7%)"
	},
	{
		value: "M",
		label: "M (15%)"
	},
	{
		value: "Q",
		label: "Q (25%)"
	},
	{
		value: "H",
		label: "H (30%)"
	}
];
function QrGenerator() {
	const textId = useId();
	const sizeId = useId();
	const fgId = useId();
	const bgId = useId();
	const canvasRef = useRef(null);
	const { consumeSmartPayload } = useSmartPayload();
	const [text, setText] = useState(() => consumeSmartPayload("qr-generator")?.value ?? "https://example.com");
	const [ecc, setEcc] = useState("M");
	const [pixelSize, setPixelSize] = useState("256");
	const [fgColor, setFgColor] = useState("#17161D");
	const [bgColor, setBgColor] = useState("#FFFFFF");
	const [pngBlob, setPngBlob] = useState(null);
	const safeSize = Math.min(1024, Math.max(128, Number(pixelSize) || 256));
	const matrix = useMemo(() => buildQrMatrix(text, {
		ecc,
		margin: 4
	}), [text, ecc]);
	const svgString = useMemo(() => matrix.ok ? buildQrSvg(matrix, {
		pixelSize: safeSize,
		fgColor,
		bgColor
	}) : "", [
		matrix,
		safeSize,
		fgColor,
		bgColor
	]);
	const contrast = useMemo(() => analyzeContrast(fgColor, bgColor), [fgColor, bgColor]);
	useEffect(() => {
		if (!matrix.ok || !canvasRef.current) return;
		const canvas = canvasRef.current;
		const { size, data, margin, totalModules } = matrix;
		canvas.width = safeSize;
		canvas.height = safeSize;
		const ctx = canvas.getContext("2d");
		if (!ctx) return;
		ctx.fillStyle = bgColor;
		ctx.fillRect(0, 0, safeSize, safeSize);
		const cell = safeSize / totalModules;
		ctx.fillStyle = fgColor;
		for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) if (data[y][x]) ctx.fillRect(Math.floor((x + margin) * cell), Math.floor((y + margin) * cell), Math.ceil(cell), Math.ceil(cell));
		canvas.toBlob((blob) => {
			if (blob) setPngBlob(blob);
		}, "image/png");
	}, [
		matrix,
		safeSize,
		fgColor,
		bgColor
	]);
	const handleReset = () => {
		setText("https://example.com");
		setEcc("M");
		setPixelSize("256");
		setFgColor("#17161D");
		setBgColor("#FFFFFF");
	};
	return /* @__PURE__ */ jsxs("div", {
		className: "space-y-6",
		children: [/* @__PURE__ */ jsx(ToolPanel, {
			title: "QR Content & Style",
			actions: /* @__PURE__ */ jsxs("div", {
				className: "flex flex-wrap gap-2",
				children: [/* @__PURE__ */ jsxs("button", {
					type: "button",
					onClick: () => setText("https://toolsroom.local/tools/qr-generator"),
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
					/* @__PURE__ */ jsx(Field, {
						id: textId,
						label: "Text or URL",
						children: /* @__PURE__ */ jsx(TextArea, {
							id: textId,
							value: text,
							onChange: (e) => setText(e.target.value),
							rows: 3,
							placeholder: "Enter URL, Wi-Fi text, or plain text…"
						})
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "grid gap-4 sm:grid-cols-2",
						children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("span", {
							className: "mb-1.5 block text-sm font-semibold text-ink",
							children: "Error Correction"
						}), /* @__PURE__ */ jsx(SegmentedControl, {
							label: "Error correction level",
							options: ECC_OPTIONS,
							value: ecc,
							onChange: setEcc
						})] }), /* @__PURE__ */ jsx(Field, {
							id: sizeId,
							label: "PNG / SVG Size (px, 128–1024)",
							children: /* @__PURE__ */ jsx(NumberInput, {
								id: sizeId,
								value: pixelSize,
								onChange: (e) => setPixelSize(e.target.value),
								min: "128",
								max: "1024",
								step: "32"
							})
						})]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "grid gap-4 sm:grid-cols-2",
						children: [/* @__PURE__ */ jsx(Field, {
							id: fgId,
							label: "Foreground Color",
							children: /* @__PURE__ */ jsxs("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ jsx("input", {
									id: fgId,
									type: "color",
									value: fgColor,
									onChange: (e) => setFgColor(e.target.value),
									className: "h-11 w-14 cursor-pointer rounded-[10px] border-[1.5px] border-line bg-bg p-1"
								}), /* @__PURE__ */ jsx("span", {
									className: "font-mono text-sm text-muted",
									children: fgColor
								})]
							})
						}), /* @__PURE__ */ jsx(Field, {
							id: bgId,
							label: "Background Color",
							children: /* @__PURE__ */ jsxs("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ jsx("input", {
									id: bgId,
									type: "color",
									value: bgColor,
									onChange: (e) => setBgColor(e.target.value),
									className: "h-11 w-14 cursor-pointer rounded-[10px] border-[1.5px] border-line bg-bg p-1"
								}), /* @__PURE__ */ jsx("span", {
									className: "font-mono text-sm text-muted",
									children: bgColor
								})]
							})
						})]
					})
				]
			})
		}), /* @__PURE__ */ jsx(ToolPanel, {
			title: "QR Preview & Download",
			actions: /* @__PURE__ */ jsxs("div", {
				className: "flex flex-wrap gap-2",
				children: [
					/* @__PURE__ */ jsx(CopyButton, {
						text: svgString,
						disabled: !matrix.ok,
						label: "Copy SVG"
					}),
					/* @__PURE__ */ jsx(DownloadButton, {
						data: svgString,
						filename: "qrcode.svg",
						mimeType: "image/svg+xml;charset=utf-8",
						label: "Download SVG",
						disabled: !matrix.ok
					}),
					/* @__PURE__ */ jsx(DownloadButton, {
						data: pngBlob,
						filename: "qrcode.png",
						mimeType: "image/png",
						label: "Download PNG",
						disabled: !matrix.ok || !pngBlob
					})
				]
			}),
			children: !matrix.ok ? /* @__PURE__ */ jsx(StatusMessage, {
				tone: "error",
				children: matrix.error
			}) : /* @__PURE__ */ jsxs("div", {
				className: "space-y-4",
				children: [(contrast.lowContrast || contrast.inverted) && /* @__PURE__ */ jsx(StatusMessage, {
					tone: "warning",
					children: contrast.inverted ? "Light-on-dark QR codes fail on some older camera scanners. Dark modules on a light background are more reliable." : "Low contrast between foreground and background colors may prevent scanners from reading this code."
				}), /* @__PURE__ */ jsxs("div", {
					className: "flex flex-col items-center justify-center rounded-[16px] border-[1.5px] border-line bg-bg p-6",
					children: [/* @__PURE__ */ jsx("canvas", {
						ref: canvasRef,
						"aria-label": "Generated QR code preview",
						className: "h-auto max-w-[280px] rounded-[12px] border-[1.5px] border-line bg-white"
					}), /* @__PURE__ */ jsxs("p", {
						className: "mt-3 text-xs text-muted",
						children: [
							"Quiet zone: ",
							matrix.margin,
							" modules · Matrix: ",
							matrix.size,
							"×",
							matrix.size,
							". Scan on two phones before printing."
						]
					})]
				})]
			})
		})]
	});
}
export { QrGenerator as default };
