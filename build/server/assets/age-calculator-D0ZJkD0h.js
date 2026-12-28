import { useId, useMemo, useState } from "react";
import { RotateCcw, Sparkles } from "lucide-react";
import { a as ResultStat, c as Field, i as CopyButton, l as ToolPanel, t as StatusMessage } from "./tool-ui-V0-UtKbT.js";
import { t as useHydrated } from "./useHydrated-DoEHI4Dk.js";
import { jsx, jsxs } from "react/jsx-runtime";
// src/tools/calculators/age-calculator/logic.js
var ISO_RE = /^(\d{4})-(\d{2})-(\d{2})$/;
function isLeapYear(year) {
	return year % 4 === 0 && year % 100 !== 0 || year % 400 === 0;
}
function daysInMonthUtc(year, month1To12) {
	return new Date(Date.UTC(year, month1To12, 0)).getUTCDate();
}
function parseIsoCalendarDate(str) {
	if (typeof str !== "string") return null;
	const match = ISO_RE.exec(str.trim());
	if (!match) return null;
	const year = Number(match[1]);
	const month = Number(match[2]);
	const day = Number(match[3]);
	const dt = new Date(Date.UTC(year, month - 1, day));
	if (dt.getUTCFullYear() !== year || dt.getUTCMonth() !== month - 1 || dt.getUTCDate() !== day) return null;
	return {
		year,
		month,
		day,
		utcMs: dt.getTime()
	};
}
function formatUtcIso(year, month, day) {
	return `${String(year).padStart(4, "0")}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}
function getLocalTodayIso(now = /* @__PURE__ */ new Date()) {
	return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}
function getBirthdayInYear(birthMonth, birthDay, targetYear) {
	if (birthMonth === 2 && birthDay === 29 && !isLeapYear(targetYear)) return {
		year: targetYear,
		month: 3,
		day: 1,
		utcMs: Date.UTC(targetYear, 2, 1)
	};
	return {
		year: targetYear,
		month: birthMonth,
		day: birthDay,
		utcMs: Date.UTC(targetYear, birthMonth - 1, birthDay)
	};
}
function calculateAge(birthDateStr, asOfDateStr) {
	const birth = parseIsoCalendarDate(birthDateStr);
	if (!birth) return {
		ok: false,
		error: "Enter a valid birth date (YYYY-MM-DD)."
	};
	const asOf = parseIsoCalendarDate(asOfDateStr);
	if (!asOf) return {
		ok: false,
		error: "Enter a valid 'as-of' date (YYYY-MM-DD)."
	};
	if (birth.utcMs > asOf.utcMs) return {
		ok: false,
		error: "Birth date cannot be in the future relative to the as-of date."
	};
	let years = asOf.year - birth.year;
	let months = asOf.month - birth.month;
	let days = asOf.day - birth.day;
	if (days < 0) {
		months -= 1;
		const prevMonth = asOf.month === 1 ? 12 : asOf.month - 1;
		const prevMonthYear = asOf.month === 1 ? asOf.year - 1 : asOf.year;
		days += daysInMonthUtc(prevMonthYear, prevMonth);
		if (days < 0) days = asOf.day;
	}
	if (months < 0) {
		years -= 1;
		months += 12;
	}
	const MS_PER_DAY = 864e5;
	const totalDays = Math.round((asOf.utcMs - birth.utcMs) / MS_PER_DAY);
	let nextBday = getBirthdayInYear(birth.month, birth.day, asOf.year);
	if (nextBday.utcMs < asOf.utcMs) nextBday = getBirthdayInYear(birth.month, birth.day, asOf.year + 1);
	const daysToNextBirthday = Math.round((nextBday.utcMs - asOf.utcMs) / MS_PER_DAY);
	return {
		ok: true,
		years,
		months,
		days,
		totalDays,
		daysToNextBirthday,
		nextBirthdayIso: formatUtcIso(nextBday.year, nextBday.month, nextBday.day),
		isLeapBirthday: birth.month === 2 && birth.day === 29
	};
}
// src/tools/calculators/age-calculator/index.jsx
function AgeCalculator() {
	const birthId = useId();
	const asOfId = useId();
	const defaultToday = useHydrated() ? getLocalTodayIso() : "2026-12-26";
	const [birthDate, setBirthDate] = useState("1998-05-14");
	const [asOfOverride, setAsOfOverride] = useState(null);
	const asOfDate = asOfOverride ?? defaultToday;
	const result = useMemo(() => calculateAge(birthDate, asOfDate), [birthDate, asOfDate]);
	const summary = result.ok ? `Age: ${result.years} years, ${result.months} months, ${result.days} days (${result.totalDays.toLocaleString()} total days). Next birthday: ${result.nextBirthdayIso} (${result.daysToNextBirthday} days).` : "";
	const handleReset = () => {
		setBirthDate("1998-05-14");
		setAsOfOverride(null);
	};
	return /* @__PURE__ */ jsxs("div", {
		className: "space-y-6",
		children: [/* @__PURE__ */ jsx(ToolPanel, {
			title: "Dates",
			actions: /* @__PURE__ */ jsxs("div", {
				className: "flex flex-wrap gap-2",
				children: [/* @__PURE__ */ jsxs("button", {
					type: "button",
					onClick: () => {
						setBirthDate("2000-02-29");
						setAsOfOverride(null);
					},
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
				className: "grid gap-4 sm:grid-cols-2",
				children: [/* @__PURE__ */ jsx(Field, {
					id: birthId,
					label: "Date of birth",
					children: /* @__PURE__ */ jsx("input", {
						id: birthId,
						type: "date",
						value: birthDate,
						onChange: (e) => setBirthDate(e.target.value),
						className: "min-h-[44px] w-full rounded-[12px] border-[1.5px] border-line bg-bg px-3.5 py-2 font-mono text-base text-ink focus:border-primary"
					})
				}), /* @__PURE__ */ jsx(Field, {
					id: asOfId,
					label: "Calculate age as of",
					children: /* @__PURE__ */ jsx("input", {
						id: asOfId,
						type: "date",
						value: asOfDate,
						onChange: (e) => setAsOfOverride(e.target.value),
						className: "min-h-[44px] w-full rounded-[12px] border-[1.5px] border-line bg-bg px-3.5 py-2 font-mono text-base text-ink focus:border-primary"
					})
				})]
			})
		}), /* @__PURE__ */ jsx(ToolPanel, {
			title: "Age Breakdown",
			actions: /* @__PURE__ */ jsx(CopyButton, {
				text: summary,
				disabled: !result.ok,
				label: "Copy summary"
			}),
			children: !result.ok ? /* @__PURE__ */ jsx(StatusMessage, {
				tone: "error",
				children: result.error
			}) : /* @__PURE__ */ jsxs("div", {
				"aria-live": "polite",
				className: "space-y-4",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "grid gap-3 sm:grid-cols-3",
					children: [
						/* @__PURE__ */ jsx(ResultStat, {
							label: "Exact Age",
							value: `${result.years}y ${result.months}m ${result.days}d`,
							highlight: true
						}),
						/* @__PURE__ */ jsx(ResultStat, {
							label: "Total Days",
							value: result.totalDays.toLocaleString("en-US")
						}),
						/* @__PURE__ */ jsx(ResultStat, {
							label: "Next Birthday",
							value: `${result.daysToNextBirthday} days`,
							sub: result.nextBirthdayIso
						})
					]
				}), /* @__PURE__ */ jsx(StatusMessage, {
					tone: "info",
					children: "Calculated using UTC calendar arithmetic. In non-leap years, a 29 February birthday is counted on 1 March."
				})]
			})
		})]
	});
}
export { AgeCalculator as default };
