import { createElement } from "react";
import { Braces, Calculator, CalendarDays, CaseSensitive, FileText, Fingerprint, ImageDown, Percent, QrCode, ReceiptIndianRupee, Sparkles, Terminal, Timer, Type } from "lucide-react";
// src/registry/categories.js
var categories = [
	{
		id: "calculators",
		number: "01",
		verb: "CALCULATE",
		name: "Calculators",
		description: "Tax, percentage, and calendar math computed locally.",
		fill: "#F05B3F",
		textOnFill: "#191A1C",
		linkColor: "#9E2A14",
		icon: "Calculator"
	},
	{
		id: "developer",
		number: "02",
		verb: "DEVELOP",
		name: "Developer",
		description: "Strict JSON validation, identifiers, and structured inspection.",
		fill: "#365DCE",
		textOnFill: "#FFFFFF",
		linkColor: "#2545A8",
		icon: "Terminal"
	},
	{
		id: "text",
		number: "03",
		verb: "CREATE",
		name: "Text",
		description: "Counting, casing, and copy cleanup with zero server round-trips.",
		fill: "#F3CF4D",
		textOnFill: "#191A1C",
		linkColor: "#6E5400",
		icon: "Type"
	},
	{
		id: "everyday",
		number: "04",
		verb: "EVERYDAY",
		name: "Everyday",
		description: "QR codes, local image compression, and focused timeboxing.",
		fill: "#A9D2BD",
		textOnFill: "#191A1C",
		linkColor: "#1E5B42",
		icon: "Sparkles"
	}
];
var categoryById = Object.fromEntries(categories.map((c) => [c.id, c]));
// src/registry/tools.js
var tools = [
	{
		id: "gst-calculator",
		name: "GST Calculator",
		action: "Add GST to a price",
		example: "₹1,000 + 18% = ₹1,180",
		taskGroup: "money",
		description: "Add or remove GST and see the exact CGST, SGST, or IGST split in INR.",
		category: "calculators",
		route: "/tools/gst-calculator",
		component: "calculators/gst-calculator",
		keywords: [
			"gst",
			"tax",
			"cgst",
			"sgst",
			"igst",
			"india",
			"price"
		],
		icon: "ReceiptIndianRupee",
		featured: true,
		popular: true,
		isActive: true,
		dateAdded: "2026-12-26",
		seo: {
			title: "GST Calculator — Add or Remove GST with CGST, SGST & IGST Split",
			description: "Calculate Indian GST in paise precision. Add or remove 5%, 18%, 40%, or custom GST rates and view exact CGST, SGST, or IGST splits locally."
		},
		content: {
			howItWorks: "To add GST, tax is computed as base × (rate / 100). To remove GST from a tax-inclusive total, base is computed as total × 100 / (100 + rate). All arithmetic runs in integer paise so CGST and SGST always sum to the exact total tax.",
			faq: [{
				q: "How is intra-state vs inter-state GST split?",
				a: "Intra-state supplies split the total GST equally into CGST and SGST. Inter-state supplies apply the entire tax as IGST."
			}, {
				q: "Are all goods taxed at 5%, 18%, or 40%?",
				a: "No. Some goods and services use other rates or exemptions. Always verify the applicable GST rate for your supply."
			}]
		}
	},
	{
		id: "percentage-calculator",
		name: "Percentage Calculator",
		action: "Work out a percentage",
		example: "20% of 150 = 30",
		taskGroup: "money",
		description: "Compute X% of Y, percentage share, percentage change, or add/subtract %.",
		category: "calculators",
		route: "/tools/percentage-calculator",
		component: "calculators/percentage-calculator",
		keywords: [
			"percentage",
			"percent",
			"change",
			"ratio",
			"discount",
			"maths"
		],
		icon: "Percent",
		featured: false,
		popular: true,
		isActive: true,
		dateAdded: "2026-12-26",
		seo: {
			title: "Percentage Calculator — Percent Of, Share, and % Change",
			description: "Calculate percentages, percentage change from A to B, and percentage increases or decreases with step-by-step formulas in your browser."
		},
		content: {
			howItWorks: "Select one of four modes: X% of Y uses (X / 100) × Y; X is what % of Y uses (X / Y) × 100; percentage change from A to B uses ((B − A) / |A|) × 100; and adjustment adds or subtracts X% of the base.",
			faq: [{
				q: "Why does percentage change divide by |A|?",
				a: "Using the absolute starting value ensures increases from negative numbers have the expected positive sign."
			}, {
				q: "What happens if the divisor is 0?",
				a: "Division by zero is blocked with a clear message instead of showing Infinity or NaN."
			}]
		}
	},
	{
		id: "age-calculator",
		name: "Age Calculator",
		action: "Find your exact age",
		example: "14 Mar 2000 to years, months, days",
		taskGroup: "money",
		description: "Find exact age in years, months, and days plus days until next birthday.",
		category: "calculators",
		route: "/tools/age-calculator",
		component: "calculators/age-calculator",
		keywords: [
			"age",
			"birthday",
			"calendar",
			"days",
			"date",
			"years"
		],
		icon: "CalendarDays",
		featured: false,
		popular: false,
		isActive: true,
		dateAdded: "2026-12-26",
		seo: {
			title: "Age Calculator — Exact Years, Months, Days & Next Birthday",
			description: "Calculate exact age using calendar date arithmetic, total days lived, and days remaining until your next birthday."
		},
		content: {
			howItWorks: "Age is computed from calendar year, month, and day parts using UTC arithmetic rather than dividing milliseconds by 365. In non-leap years, a 29 February birthday is counted on 1 March.",
			faq: [{
				q: "How are leap year birthdays handled?",
				a: "A 29 February birthday is treated as 1 March in non-leap years when calculating your next birthday."
			}, {
				q: "Why not divide milliseconds by 365?",
				a: "Months vary between 28 and 31 days and leap years have 366 days, so calendar arithmetic is required for exact dates."
			}]
		}
	},
	{
		id: "word-counter",
		name: "Word Counter",
		action: "Count words and letters",
		example: "\"Hello world\" = 2 words",
		taskGroup: "writing",
		description: "Count words, characters, sentences, paragraphs, and reading time live.",
		category: "text",
		route: "/tools/word-counter",
		component: "text/word-counter",
		keywords: [
			"word",
			"character",
			"counter",
			"count letters",
			"reading time",
			"text"
		],
		icon: "FileText",
		featured: true,
		popular: true,
		isActive: true,
		dateAdded: "2026-12-26",
		seo: {
			title: "Word Counter — Words, Characters, Sentences & Reading Time",
			description: "Count words, characters with and without spaces, sentences, paragraphs, and estimated reading time locally using Intl.Segmenter."
		},
		content: {
			howItWorks: "Uses the browser's Intl.Segmenter for multi-script word boundaries (including Devanagari) and grapheme clusters so emoji count as one character. Reading time is estimated at 200 words per minute.",
			faq: [{
				q: "How are emoji counted?",
				a: "Grapheme segmentation counts multi-codepoint emoji (such as skin-tone or ZWJ sequences) as one character."
			}, {
				q: "Does large text freeze the page?",
				a: "The calculation is deferred with React useDeferredValue so typing remains responsive even with 100,000+ characters."
			}]
		}
	},
	{
		id: "case-converter",
		name: "Case Converter",
		action: "Change text to CAPS or small",
		example: "hello → HELLO",
		taskGroup: "writing",
		description: "Convert text between UPPER, lower, Title, camelCase, snake_case, and kebab-case.",
		category: "text",
		route: "/tools/case-converter",
		component: "text/case-converter",
		keywords: [
			"case",
			"camelCase",
			"snake_case",
			"kebab-case",
			"uppercase",
			"caps"
		],
		icon: "CaseSensitive",
		featured: false,
		popular: false,
		isActive: true,
		dateAdded: "2026-12-26",
		seo: {
			title: "Case Converter — Title, Sentence, camelCase, snake_case & kebab-case",
			description: "Convert multi-line text between UPPER, lower, Title, Sentence, camelCase, PascalCase, snake_case, and kebab-case locally."
		},
		content: {
			howItWorks: "Preserves line breaks across all modes. Identifier formats (camelCase, PascalCase, snake_case, kebab-case) tokenize each line independently so lists of names convert cleanly.",
			faq: [{
				q: "Can I convert multiple lines of variable names at once?",
				a: "Yes. Line breaks are preserved and each line is converted independently."
			}]
		}
	},
	{
		id: "json-formatter",
		name: "JSON Formatter",
		action: "Clean up messy JSON",
		example: "{\"a\":1} shown neatly",
		taskGroup: "coding",
		description: "Format, minify, and strictly validate JSON with exact line and column errors.",
		category: "developer",
		route: "/tools/json-formatter",
		component: "developer/json-formatter",
		keywords: [
			"json",
			"formatter",
			"validator",
			"minify",
			"lint",
			"pretty"
		],
		icon: "Braces",
		featured: true,
		popular: true,
		isActive: true,
		dateAdded: "2026-12-26",
		seo: {
			title: "JSON Formatter & Validator — Strict JSON with Line/Column Errors",
			description: "Format, minify, and strictly validate JSON files up to 5 MB in your browser with exact error positions and safe-integer warnings."
		},
		content: {
			howItWorks: "Parses input in strict JSON mode (no comments or trailing commas) using jsonc-parser to pinpoint line and column numbers. Inputs over 1 MB run in a Web Worker; inputs over 5 MB are refused.",
			faq: [{
				q: "Why does it warn about large integers?",
				a: "JavaScript numbers lose precision above Number.MAX_SAFE_INTEGER (9007199254740991), so reformatting via JSON.parse/stringify can alter large IDs."
			}, {
				q: "Are comments or trailing commas allowed?",
				a: "No. Strict RFC 8259 JSON rules are enforced so invalid payloads are caught before shipping."
			}]
		}
	},
	{
		id: "uuid-generator",
		name: "UUID Generator",
		action: "Make unique IDs",
		example: "3f2a…9c1e",
		taskGroup: "coding",
		description: "Generate 1 to 1,000 cryptographic v4 UUIDs with uppercase and hyphen options.",
		category: "developer",
		route: "/tools/uuid-generator",
		component: "developer/uuid-generator",
		keywords: [
			"uuid",
			"guid",
			"v4",
			"crypto",
			"identifier",
			"unique id"
		],
		icon: "Fingerprint",
		featured: false,
		popular: false,
		isActive: true,
		dateAdded: "2026-12-26",
		seo: {
			title: "UUID Generator — Bulk Cryptographic v4 UUIDs in Browser",
			description: "Generate up to 1,000 version 4 UUIDs using Web Crypto randomUUID(), with uppercase and hyphen-removal options."
		},
		content: {
			howItWorks: "Generates version 4 UUIDs exclusively via the browser's crypto.randomUUID() API—never Math.random(). Generated values are never persisted to storage.",
			faq: [{
				q: "Why does it require a secure context?",
				a: "Browsers restrict crypto.randomUUID() to HTTPS or localhost to guarantee cryptographic randomness."
			}]
		}
	},
	{
		id: "qr-generator",
		name: "QR Code Generator",
		action: "Turn a link into a QR code",
		example: "link → QR",
		taskGroup: "media",
		description: "Create crisp SVG and PNG QR codes with error correction and contrast checks.",
		category: "everyday",
		route: "/tools/qr-generator",
		component: "everyday/qr-generator",
		keywords: [
			"qr",
			"qrcode",
			"barcode",
			"svg",
			"png",
			"link"
		],
		icon: "QrCode",
		featured: true,
		popular: true,
		isActive: true,
		dateAdded: "2026-12-26",
		seo: {
			title: "QR Code Generator — Download SVG & PNG QR Codes Locally",
			description: "Generate QR codes locally with L/M/Q/H error correction, 4-module quiet zones, contrast warnings, and SVG or PNG export."
		},
		content: {
			howItWorks: "Encodes your text into a QR matrix using uqr with at least a 4-module quiet zone margin, then renders crisp SVG rectangles and a PNG canvas locally.",
			faq: [{
				q: "Why does it warn about light-on-dark colors?",
				a: "Some older camera scanners expect dark modules on a light background and fail to read inverted QR codes."
			}, {
				q: "Should I test before printing?",
				a: "Yes. Always scan the downloaded PNG or SVG on at least two phones before printing."
			}]
		}
	},
	{
		id: "image-compressor",
		name: "Image Compressor",
		action: "Make a photo smaller",
		example: "4 MB → 600 KB",
		taskGroup: "media",
		description: "Compress and resize JPEG, PNG, or WebP images locally up to 25 MB.",
		category: "everyday",
		route: "/tools/image-compressor",
		component: "everyday/image-compressor",
		keywords: [
			"image",
			"compress",
			"shrink photo",
			"resize",
			"jpeg",
			"webp"
		],
		icon: "ImageDown",
		featured: false,
		popular: false,
		isActive: true,
		dateAdded: "2026-12-26",
		seo: {
			title: "Image Compressor — Resize & Compress JPEG, PNG, WebP Locally",
			description: "Compress and resize JPEG, PNG, and WebP images up to 25 MB inside a browser Web Worker with zero uploads."
		},
		content: {
			howItWorks: "Decodes images with createImageBitmap (respecting EXIF orientation) and re-encodes via OffscreenCanvas in a Web Worker. Images over 16 megapixels are downscaled, and metadata is stripped.",
			faq: [{
				q: "Why didn't my PNG shrink much?",
				a: "PNG is a lossless format; converting photographs to JPEG or WebP yields much smaller files."
			}, {
				q: "What happens to transparent areas when converting to JPEG?",
				a: "JPEG does not support transparency, so transparent pixels are filled with white (#FFFFFF)."
			}]
		}
	},
	{
		id: "pomodoro-timer",
		name: "Pomodoro Timer",
		action: "Focus with a timer",
		example: "25:00",
		taskGroup: "focus",
		description: "Focus and break intervals with Web Audio chime and refresh recovery.",
		category: "everyday",
		route: "/tools/pomodoro-timer",
		component: "everyday/pomodoro-timer",
		keywords: [
			"pomodoro",
			"timer",
			"focus",
			"productivity",
			"break",
			"clock"
		],
		icon: "Timer",
		featured: false,
		popular: false,
		isActive: true,
		dateAdded: "2026-12-26",
		seo: {
			title: "Pomodoro Timer — Focus Intervals with Chime & Refresh Recovery",
			description: "Timestamp-accurate Pomodoro timer with customizable focus and break durations, Web Audio chime, and optional desktop alerts."
		},
		content: {
			howItWorks: "Computes remaining time from an end timestamp rather than counting ticks, so backgrounding a tab or refreshing the page keeps the countdown accurate.",
			faq: [{
				q: "Do I have to allow browser notifications?",
				a: "No. Notifications are optional and requested only when you click Enable alerts; the Web Audio chime and tab title work without them."
			}]
		}
	}
];
// src/registry/icon-names.js
var KNOWN_ICONS = [
	"Calculator",
	"ReceiptIndianRupee",
	"Percent",
	"CalendarDays",
	"Type",
	"FileText",
	"CaseSensitive",
	"Terminal",
	"Braces",
	"Fingerprint",
	"Sparkles",
	"QrCode",
	"ImageDown",
	"Timer"
];
// src/registry/validate.js
var KEBAB_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
var ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
function isRealIsoDate(value) {
	if (typeof value !== "string" || !ISO_DATE_RE.test(value)) return false;
	const [y, m, d] = value.split("-").map(Number);
	const dt = new Date(Date.UTC(y, m - 1, d));
	return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
}
function validateToolEntry(tool, categories, seenIds, seenRoutes) {
	const errors = [];
	const label = tool?.id || tool?.name || "(unknown)";
	const categoryIds = new Set(categories.map((c) => c.id));
	const iconSet = new Set(KNOWN_ICONS);
	if (!tool || typeof tool !== "object") return [`${label}: entry must be an object`];
	if (typeof tool.id !== "string" || !KEBAB_RE.test(tool.id)) errors.push(`${label}: id must be kebab-case`);
	else {
		if (seenIds.has(tool.id)) errors.push(`${label}: duplicate id "${tool.id}"`);
		seenIds.add(tool.id);
	}
	if (typeof tool.name !== "string" || !tool.name.trim()) errors.push(`${label}: name is required`);
	if (typeof tool.action !== "string" || !tool.action.trim()) errors.push(`${label}: action is required`);
	if (typeof tool.example !== "string" || !tool.example.trim()) errors.push(`${label}: example is required`);
	if (typeof tool.description !== "string" || !tool.description.trim()) errors.push(`${label}: description is required`);
	else if (tool.description.length > 160) errors.push(`${label}: description exceeds 160 characters (${tool.description.length})`);
	if (typeof tool.category !== "string" || !categoryIds.has(tool.category)) errors.push(`${label}: unknown category "${tool.category}"`);
	const expectedRoute = `/tools/${tool.id}`;
	if (typeof tool.route !== "string" || tool.route !== expectedRoute) errors.push(`${label}: route must equal "${expectedRoute}"`);
	else {
		if (seenRoutes.has(tool.route)) errors.push(`${label}: duplicate route "${tool.route}"`);
		seenRoutes.add(tool.route);
	}
	if (typeof tool.component !== "string" || !tool.component.trim()) errors.push(`${label}: component path is required`);
	else {
		const parts = tool.component.split("/");
		const folderName = parts[parts.length - 1];
		if (folderName !== tool.id) errors.push(`${label}: component folder "${folderName}" must match id "${tool.id}"`);
		if (parts.length !== 2 || parts[0] !== tool.category) errors.push(`${label}: component "${tool.component}" must be "<category>/<id>"`);
	}
	if (!Array.isArray(tool.keywords) || tool.keywords.length < 3 || tool.keywords.some((k) => typeof k !== "string" || !k.trim())) errors.push(`${label}: keywords must be an array of at least 3 non-empty strings`);
	if (typeof tool.icon !== "string" || !iconSet.has(tool.icon)) errors.push(`${label}: unknown icon "${tool.icon}"`);
	for (const boolField of [
		"featured",
		"popular",
		"isActive"
	]) if (typeof tool[boolField] !== "boolean") errors.push(`${label}: ${boolField} must be a boolean`);
	if (!isRealIsoDate(tool.dateAdded)) errors.push(`${label}: dateAdded must be a real YYYY-MM-DD date`);
	if (tool.isActive) {
		if (!tool.seo || typeof tool.seo.title !== "string" || !tool.seo.title.trim() || typeof tool.seo.description !== "string" || !tool.seo.description.trim()) errors.push(`${label}: active tools must define seo.title and seo.description`);
	}
	if (!tool.content || typeof tool.content.howItWorks !== "string" || !tool.content.howItWorks.trim() || !Array.isArray(tool.content.faq)) errors.push(`${label}: content.howItWorks and content.faq are required`);
	return errors;
}
function validateRegistry(toolList, categoryList) {
	const seenIds = /* @__PURE__ */ new Set();
	const seenRoutes = /* @__PURE__ */ new Set();
	const valid = [];
	const errors = [];
	for (const tool of toolList) {
		const entryErrors = validateToolEntry(tool, categoryList, seenIds, seenRoutes);
		if (entryErrors.length > 0) errors.push(...entryErrors);
		else valid.push(tool);
	}
	return {
		valid,
		errors
	};
}
// src/registry/index.js
var { valid, errors } = validateRegistry(tools, categories);
errors.length;
var activeTools = valid.filter((t) => t.isActive);
var toolById = Object.fromEntries(activeTools.map((t) => [t.id, t]));
function getToolsByCategory(categoryId) {
	return activeTools.filter((t) => t.category === categoryId);
}
function getRelatedTools(tool, limit = 3) {
	return activeTools.filter((t) => t.category === tool.category && t.id !== tool.id).slice(0, limit);
}
// src/utils/search.js
function editDistanceWithinOne(a, b) {
	if (a === b) return true;
	const la = a.length;
	const lb = b.length;
	if (Math.abs(la - lb) > 1) return false;
	let i = 0;
	let j = 0;
	let edits = 0;
	while (i < la && j < lb) if (a[i] === b[j]) {
		i++;
		j++;
	} else {
		edits++;
		if (edits > 1) return false;
		if (la > lb) i++;
		else if (lb > la) j++;
		else {
			i++;
			j++;
		}
	}
	if (i < la || j < lb) edits++;
	return edits <= 1;
}
function scoreField(text, token, weight) {
	if (!text) return 0;
	const normalized = text.toLowerCase();
	if (normalized === token) return weight * 4;
	if (normalized.startsWith(token)) return weight * 3;
	const words = normalized.split(/[^a-z0-9]+/).filter(Boolean);
	for (const w of words) {
		if (w === token) return weight * 3;
		if (w.startsWith(token)) return weight * 2;
	}
	if (normalized.includes(token)) return weight * 1.5;
	if (token.length >= 4) {
		for (const w of words) if (w.length >= 4 && editDistanceWithinOne(w, token)) return weight * 1;
	}
	return 0;
}
function searchTools(tools, query, categoryFilter = "") {
	const filteredByCategory = categoryFilter ? tools.filter((t) => t.category === categoryFilter) : tools;
	const trimmed = (query || "").trim().toLowerCase();
	if (!trimmed) return filteredByCategory;
	const tokens = trimmed.split(/\s+/).filter(Boolean);
	const scored = [];
	for (const tool of filteredByCategory) {
		let totalScore = 0;
		let allTokensMatched = true;
		for (const token of tokens) {
			const nameScore = Math.max(scoreField(tool.name, token, 100), scoreField(tool.action || "", token, 100));
			const keywordScore = Math.max(0, ...(tool.keywords || []).map((k) => scoreField(k, token, 50)));
			const categoryScore = scoreField(tool.category, token, 25);
			const descScore = scoreField(tool.description, token, 10);
			if (Math.max(nameScore, keywordScore, categoryScore, descScore) === 0) {
				allTokensMatched = false;
				break;
			}
			totalScore += nameScore + keywordScore + categoryScore + descScore;
		}
		if (allTokensMatched && totalScore > 0) scored.push({
			tool,
			score: totalScore
		});
	}
	scored.sort((a, b) => b.score - a.score || a.tool.name.localeCompare(b.tool.name));
	return scored.map((item) => item.tool);
}
function getClosestTools(tools, limit = 4) {
	const popular = tools.filter((t) => t.popular);
	return (popular.length > 0 ? popular : tools).slice(0, limit);
}
// src/registry/icons.js
var iconMap = {
	Calculator,
	ReceiptIndianRupee,
	Percent,
	CalendarDays,
	Type,
	FileText,
	CaseSensitive,
	Terminal,
	Braces,
	Fingerprint,
	Sparkles,
	QrCode,
	ImageDown,
	Timer
};
function ToolIcon({ name, className = "h-5 w-5" }) {
	return createElement(iconMap[name] || Sparkles, {
		className,
		"aria-hidden": "true"
	});
}
export { getRelatedTools as a, categories as c, activeTools as i, categoryById as l, getClosestTools as n, getToolsByCategory as o, searchTools as r, toolById as s, ToolIcon as t };
