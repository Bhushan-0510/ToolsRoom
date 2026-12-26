import { createContext, createElement, useCallback, useContext, useMemo, useState } from "react";
// src/hooks/useSmartPayload.js
var currentPayload = null;
var SmartPayloadContext = createContext(null);
function SmartPayloadProvider({ children }) {
	const [payload, setPayload] = useState(null);
	const setSmartPayload = useCallback((next) => {
		currentPayload = next;
		setPayload(next);
	}, []);
	const consumeSmartPayload = useCallback((toolId) => {
		if (!currentPayload || currentPayload.toolId !== toolId) return null;
		const found = currentPayload;
		currentPayload = null;
		return found;
	}, []);
	const value = useMemo(() => ({
		payload,
		setSmartPayload,
		consumeSmartPayload
	}), [
		payload,
		setSmartPayload,
		consumeSmartPayload
	]);
	return createElement(SmartPayloadContext.Provider, { value }, children);
}
function useSmartPayload() {
	const ctx = useContext(SmartPayloadContext);
	if (!ctx) return {
		payload: null,
		setSmartPayload: () => {},
		consumeSmartPayload: () => null
	};
	return ctx;
}
function detectSmartSuggestion(text, files) {
	if (files && files.length > 0) {
		const img = Array.from(files).find((f) => /^image\/(jpeg|png|webp)$/i.test(f.type));
		if (img) return {
			toolId: "image-compressor",
			label: `Compress "${img.name}" in Image Compressor`,
			type: "image",
			file: img
		};
	}
	const trimmed = (text || "").trim();
	if (!trimmed) return null;
	if (/^https?:\/\/\S+$/i.test(trimmed)) return {
		toolId: "qr-generator",
		label: "Turn this URL into a QR code",
		type: "text",
		value: trimmed
	};
	if ((trimmed.startsWith("{") || trimmed.startsWith("[")) && trimmed.length >= 2) try {
		JSON.parse(trimmed);
		return {
			toolId: "json-formatter",
			label: "Format & validate this JSON",
			type: "text",
			value: trimmed
		};
	} catch {}
	if (trimmed.length >= 40) return {
		toolId: "word-counter",
		label: "Count words and letters in this text",
		type: "text",
		value: trimmed
	};
	return null;
}
export { detectSmartSuggestion as n, useSmartPayload as r, SmartPayloadProvider as t };
