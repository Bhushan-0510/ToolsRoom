import { useId } from "react";
import { m } from "motion/react";
import { jsx, jsxs } from "react/jsx-runtime";
// src/components/tool-ui/SegmentedControl.jsx
function SegmentedControl({ label, options, value, onChange, tone = "auto", className = "" }) {
	const groupId = useId();
	const isDarkSurface = tone === "dark";
	return /* @__PURE__ */ jsx("div", {
		role: "radiogroup",
		"aria-label": label,
		className: `inline-flex flex-wrap gap-1 rounded-[10px] border p-1 ${isDarkSurface ? "border-[#2F323A] bg-[#141518]" : "border-line bg-surface-muted"} ${className}`,
		children: options.map((opt) => {
			const selected = opt.value === value;
			return /* @__PURE__ */ jsxs("button", {
				type: "button",
				role: "radio",
				"aria-checked": selected,
				onClick: () => onChange(opt.value),
				className: `th-btn relative min-h-[34px] rounded-[8px] px-3 py-1 text-xs font-medium transition-colors duration-150 sm:text-sm ${isDarkSurface ? selected ? "text-[#F1EFEA]" : "text-[#9AA39E] hover:text-[#F1EFEA]" : selected ? "text-ink" : "text-muted hover:text-ink"}`,
				children: [selected && /* @__PURE__ */ jsx(m.span, {
					layoutId: `seg-${groupId}`,
					transition: {
						type: "spring",
						stiffness: 260,
						damping: 26,
						mass: .9
					},
					"aria-hidden": "true",
					className: `absolute inset-0 rounded-[7px] border shadow-xs ${isDarkSurface ? "border-[#3ED6A4]/35 bg-[#162723]" : "border-line-strong bg-surface"}`
				}), /* @__PURE__ */ jsx(m.span, {
					animate: selected ? {
						scaleX: [
							1,
							1.04,
							1
						],
						scaleY: [
							1,
							.96,
							1
						]
					} : {
						scaleX: 1,
						scaleY: 1
					},
					transition: {
						duration: .2,
						ease: [
							.23,
							1,
							.32,
							1
						]
					},
					className: "relative z-10 inline-block",
					children: opt.label
				})]
			}, opt.value);
		})
	});
}
export { SegmentedControl as t };
