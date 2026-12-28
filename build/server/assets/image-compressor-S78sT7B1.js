import { useEffect, useId, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";
import { r as useSmartPayload } from "./useSmartPayload-Cve4fJAI.js";
import { a as ResultStat, c as Field, l as ToolPanel, n as FileDrop, o as NumberInput, r as DownloadButton, t as StatusMessage } from "./tool-ui-V0-UtKbT.js";
import { t as SegmentedControl } from "./SegmentedControl-CWmGR3wq.js";
import { jsx, jsxs } from "react/jsx-runtime";
// src/tools/everyday/image-compressor/logic.js
var ALLOWED_IMAGE_TYPES = /* @__PURE__ */ new Set([
	"image/jpeg",
	"image/png",
	"image/webp"
]);
var MAX_MEGAPIXELS = 16e6;
function validateImageFile(file) {
	if (!file) return {
		ok: false,
		error: "Choose an image file first."
	};
	if (!ALLOWED_IMAGE_TYPES.has(file.type)) return {
		ok: false,
		error: "Unsupported file type. Choose a JPEG, PNG, or WebP image."
	};
	if (file.size > 26214400) return {
		ok: false,
		error: "Image exceeds the 25 MB size limit."
	};
	return { ok: true };
}
function computeTargetDimensions(width, height, maxWidth = 0) {
	let targetW = width;
	let targetH = height;
	let downscaledForMp = false;
	if (maxWidth > 0 && targetW > maxWidth) {
		const ratio = maxWidth / targetW;
		targetW = Math.round(maxWidth);
		targetH = Math.max(1, Math.round(targetH * ratio));
	}
	if (targetW * targetH > 16e6) {
		const scale = Math.sqrt(MAX_MEGAPIXELS / (targetW * targetH));
		targetW = Math.max(1, Math.floor(targetW * scale));
		targetH = Math.max(1, Math.floor(targetH * scale));
		downscaledForMp = true;
	}
	return {
		width: targetW,
		height: targetH,
		downscaledForMp
	};
}
function formatBytes(bytes) {
	if (bytes < 1024) return `${bytes} B`;
	if (bytes < 1048576) return `${(bytes / 1024).toFixed(1)} KB`;
	return `${(bytes / 1048576).toFixed(2)} MB`;
}
// src/tools/everyday/image-compressor/index.jsx
var FORMATS = [
	{
		value: "image/jpeg",
		label: "JPEG"
	},
	{
		value: "image/webp",
		label: "WebP"
	},
	{
		value: "image/png",
		label: "PNG (lossless)"
	}
];
async function compressOnMainThread(file, outputType, quality, maxWidth) {
	const bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
	const origW = bitmap.width;
	const origH = bitmap.height;
	const { width, height, downscaledForMp } = computeTargetDimensions(origW, origH, maxWidth);
	const canvas = document.createElement("canvas");
	canvas.width = width;
	canvas.height = height;
	const ctx = canvas.getContext("2d");
	if (!ctx) throw new Error("Canvas 2D context unavailable.");
	if (outputType === "image/jpeg") {
		ctx.fillStyle = "#FFFFFF";
		ctx.fillRect(0, 0, width, height);
	}
	ctx.drawImage(bitmap, 0, 0, width, height);
	bitmap.close();
	const blob = await new Promise((resolve, reject) => {
		canvas.toBlob((b) => b ? resolve(b) : reject(/* @__PURE__ */ new Error("Canvas encoding failed.")), outputType, outputType === "image/png" ? void 0 : quality);
	});
	return {
		ok: true,
		blob,
		origW,
		origH,
		width,
		height,
		downscaledForMp,
		webpUnsupported: outputType === "image/webp" && blob.type !== "image/webp"
	};
}
function ImageCompressor() {
	const qualityId = useId();
	const maxWidthId = useId();
	const { consumeSmartPayload } = useSmartPayload();
	const [sourceFile, setSourceFile] = useState(() => {
		const dropped = consumeSmartPayload("image-compressor");
		if (dropped?.file && validateImageFile(dropped.file).ok) return dropped.file;
		return null;
	});
	const [outputType, setOutputType] = useState("image/jpeg");
	const [quality, setQuality] = useState(80);
	const [maxWidth, setMaxWidth] = useState("");
	const [busy, setBusy] = useState(false);
	const [error, setError] = useState("");
	const [result, setResult] = useState(null);
	const [previewUrl, setPreviewUrl] = useState("");
	const workerRef = useRef(null);
	const reqIdRef = useRef(0);
	useEffect(() => {
		return () => {
			workerRef.current?.terminate();
			workerRef.current = null;
		};
	}, []);
	useEffect(() => {
		return () => {
			if (previewUrl) URL.revokeObjectURL(previewUrl);
		};
	}, [previewUrl]);
	const runCompression = async (file, nextType, nextQuality, nextMaxWidth) => {
		if (!file) return;
		setBusy(true);
		setError("");
		const parsedMaxWidth = Number(nextMaxWidth) > 0 ? Number(nextMaxWidth) : 0;
		const q = Math.min(1, Math.max(.1, Number(nextQuality) / 100));
		try {
			if (typeof Worker !== "undefined" && typeof OffscreenCanvas !== "undefined") {
				if (!workerRef.current) workerRef.current = new Worker(new URL("./worker.js", import.meta.url), { type: "module" });
				const id = ++reqIdRef.current;
				const workerRes = await new Promise((resolve) => {
					workerRef.current.onmessage = (e) => {
						if (e.data.id === reqIdRef.current) resolve(e.data);
					};
					workerRef.current.postMessage({
						id,
						file,
						outputType: nextType,
						quality: q,
						maxWidth: parsedMaxWidth
					});
				});
				if (!workerRes.ok) {
					setError(workerRes.error || "Could not decode image.");
					setBusy(false);
					return;
				}
				const nextUrl = URL.createObjectURL(workerRes.blob);
				setPreviewUrl(nextUrl);
				setResult(workerRes);
			} else {
				const res = await compressOnMainThread(file, nextType, q, parsedMaxWidth);
				const nextUrl = URL.createObjectURL(res.blob);
				setPreviewUrl(nextUrl);
				setResult(res);
			}
		} catch (err) {
			setError(err instanceof Error ? err.message : "Failed to decode image.");
		} finally {
			setBusy(false);
		}
	};
	const handleFiles = (files) => {
		const file = files[0];
		const check = validateImageFile(file);
		if (!check.ok) {
			setError(check.error);
			setSourceFile(null);
			setResult(null);
			return;
		}
		setSourceFile(file);
		runCompression(file, outputType, quality, maxWidth);
	};
	const savedPercent = sourceFile && result?.blob ? Math.round((sourceFile.size - result.blob.size) / sourceFile.size * 100) : 0;
	const ext = result?.blob?.type === "image/webp" ? "webp" : result?.blob?.type === "image/png" ? "png" : "jpg";
	const outputFilename = sourceFile ? `${sourceFile.name.replace(/\.[^.]+$/, "")}-compressed.${ext}` : `compressed.${ext}`;
	return /* @__PURE__ */ jsxs("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ jsx(ToolPanel, {
				title: "Image & Settings",
				actions: /* @__PURE__ */ jsxs("button", {
					type: "button",
					onClick: () => {
						setSourceFile(null);
						setResult(null);
						setError("");
						setPreviewUrl("");
					},
					className: "inline-flex min-h-[44px] items-center gap-2 rounded-[12px] border-[1.5px] border-line bg-bg px-3.5 py-2 text-sm font-semibold text-ink hover:border-ink",
					children: [/* @__PURE__ */ jsx(RotateCcw, {
						className: "h-4 w-4",
						"aria-hidden": "true"
					}), "Reset"]
				}),
				children: /* @__PURE__ */ jsxs("div", {
					className: "space-y-4",
					children: [
						/* @__PURE__ */ jsx(FileDrop, {
							accept: "image/jpeg,image/png,image/webp",
							label: "Drop a JPEG, PNG, or WebP image (up to 25 MB)",
							hint: "Processed locally in your browser. EXIF/metadata is stripped on re-encode.",
							onFiles: handleFiles
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "grid gap-4 sm:grid-cols-3 sm:items-end",
							children: [
								/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("span", {
									className: "mb-1.5 block text-sm font-semibold text-ink",
									children: "Output Format"
								}), /* @__PURE__ */ jsx(SegmentedControl, {
									label: "Output format",
									options: FORMATS,
									value: outputType,
									onChange: (fmt) => {
										setOutputType(fmt);
										runCompression(sourceFile, fmt, quality, maxWidth);
									}
								})] }),
								/* @__PURE__ */ jsx(Field, {
									id: qualityId,
									label: `Quality (${quality}%)`,
									hint: outputType === "image/png" ? "PNG is lossless" : "Lower = smaller file",
									children: /* @__PURE__ */ jsx("input", {
										id: qualityId,
										type: "range",
										min: "10",
										max: "100",
										value: quality,
										disabled: outputType === "image/png",
										onChange: (e) => {
											const q = Number(e.target.value);
											setQuality(q);
											runCompression(sourceFile, outputType, q, maxWidth);
										},
										className: "min-h-[44px] w-full accent-primary disabled:opacity-50"
									})
								}),
								/* @__PURE__ */ jsx(Field, {
									id: maxWidthId,
									label: "Max Width (px, optional)",
									children: /* @__PURE__ */ jsx(NumberInput, {
										id: maxWidthId,
										value: maxWidth,
										min: "16",
										step: "1",
										placeholder: "Original",
										onChange: (e) => {
											setMaxWidth(e.target.value);
											runCompression(sourceFile, outputType, quality, e.target.value);
										}
									})
								})
							]
						}),
						/* @__PURE__ */ jsx(StatusMessage, {
							tone: "info",
							children: "Note: PNG output is lossless and may not shrink photographic images. Re-encoding removes embedded metadata (EXIF/GPS)."
						})
					]
				})
			}),
			error && /* @__PURE__ */ jsx(StatusMessage, {
				tone: "error",
				children: error
			}),
			busy && /* @__PURE__ */ jsx(StatusMessage, {
				tone: "info",
				children: "Compressing image locally…"
			}),
			result && sourceFile && !busy && /* @__PURE__ */ jsx(ToolPanel, {
				title: "Compressed Output",
				actions: /* @__PURE__ */ jsxs("div", {
					className: "flex flex-wrap gap-2",
					children: [/* @__PURE__ */ jsx(DownloadButton, {
						data: result.blob,
						filename: outputFilename,
						mimeType: result.blob.type,
						label: "Download compressed"
					}), result.blob.size >= sourceFile.size && /* @__PURE__ */ jsx(DownloadButton, {
						data: sourceFile,
						filename: sourceFile.name,
						mimeType: sourceFile.type,
						label: "Download original"
					})]
				}),
				children: /* @__PURE__ */ jsxs("div", {
					className: "space-y-4",
					children: [
						result.downscaledForMp && /* @__PURE__ */ jsxs(StatusMessage, {
							tone: "warning",
							children: [
								"Image exceeded 16 megapixels and was automatically downscaled to ",
								result.width,
								"×",
								result.height,
								" to stay within browser memory limits."
							]
						}),
						result.webpUnsupported && /* @__PURE__ */ jsxs(StatusMessage, {
							tone: "warning",
							children: [
								"This browser does not support WebP canvas encoding and fell back to ",
								result.blob.type,
								"."
							]
						}),
						result.blob.size >= sourceFile.size && /* @__PURE__ */ jsxs(StatusMessage, {
							tone: "warning",
							children: [
								"The compressed file (",
								formatBytes(result.blob.size),
								") is not smaller than the original (",
								formatBytes(sourceFile.size),
								"). You can download the original file instead."
							]
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "grid gap-3 sm:grid-cols-3",
							children: [
								/* @__PURE__ */ jsx(ResultStat, {
									label: "Original",
									value: formatBytes(sourceFile.size),
									sub: `${result.origW}×${result.origH}`
								}),
								/* @__PURE__ */ jsx(ResultStat, {
									label: "Compressed",
									value: formatBytes(result.blob.size),
									sub: `${result.width}×${result.height}`,
									highlight: result.blob.size < sourceFile.size
								}),
								/* @__PURE__ */ jsx(ResultStat, {
									label: "Savings",
									value: savedPercent >= 0 ? `${savedPercent}% smaller` : `${Math.abs(savedPercent)}% larger`
								})
							]
						}),
						previewUrl && /* @__PURE__ */ jsx("div", {
							className: "overflow-hidden rounded-[16px] border-[1.5px] border-line bg-bg p-4 text-center",
							children: /* @__PURE__ */ jsx("img", {
								src: previewUrl,
								alt: "Compressed preview",
								className: "mx-auto max-h-80 w-auto rounded-[10px] object-contain"
							})
						})
					]
				})
			})
		]
	});
}
export { ImageCompressor as default };
