import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Bell, Pause, Play, RotateCcw, SkipForward } from "lucide-react";
import { AnimatePresence, m } from "motion/react";
import { a as ResultStat, c as Field, l as ToolPanel, o as NumberInput, t as StatusMessage } from "./tool-ui-V0-UtKbT.js";
import { t as useLocalStorage } from "./useLocalStorage-H3W9A2Z2.js";
import { jsx, jsxs } from "react/jsx-runtime";
// src/tools/everyday/pomodoro-timer/logic.js
var DEFAULT_SETTINGS = {
	focusMinutes: 25,
	shortBreakMinutes: 5,
	longBreakMinutes: 15,
	longBreakInterval: 4
};
function clampMinutes(val, fallback) {
	const n = Number(val);
	if (!Number.isFinite(n)) return fallback;
	return Math.min(180, Math.max(1, Math.round(n)));
}
function getPhaseDurationMs(phase, settings) {
	const s = settings || DEFAULT_SETTINGS;
	if (phase === "short") return clampMinutes(s.shortBreakMinutes, 5) * 6e4;
	if (phase === "long") return clampMinutes(s.longBreakMinutes, 15) * 6e4;
	return clampMinutes(s.focusMinutes, 25) * 6e4;
}
function computeRemainingMs(endAt, now = Date.now()) {
	if (!endAt) return 0;
	return Math.max(0, endAt - now);
}
function formatMmSs(ms) {
	const totalSeconds = Math.ceil(Math.max(0, ms) / 1e3);
	const mins = Math.floor(totalSeconds / 60);
	const secs = totalSeconds % 60;
	return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}
function getNextPhase(currentPhase, completedFocusCount, longBreakInterval = 4) {
	if (currentPhase === "focus") {
		const nextCount = completedFocusCount + 1;
		return {
			phase: nextCount % Math.max(1, longBreakInterval) === 0 ? "long" : "short",
			completedFocusCount: nextCount
		};
	}
	return {
		phase: "focus",
		completedFocusCount
	};
}
// src/tools/everyday/pomodoro-timer/index.jsx
var INITIAL_STATE = {
	settings: DEFAULT_SETTINGS,
	phase: "focus",
	completedFocusCount: 0,
	running: false,
	endAt: null,
	pausedRemainingMs: DEFAULT_SETTINGS.focusMinutes * 6e4
};
function playChime(audioCtxRef) {
	try {
		const AudioCtx = window.AudioContext || window.webkitAudioContext;
		if (!AudioCtx) return;
		if (!audioCtxRef.current) audioCtxRef.current = new AudioCtx();
		const ctx = audioCtxRef.current;
		if (ctx.state === "suspended") ctx.resume();
		const now = ctx.currentTime;
		const osc = ctx.createOscillator();
		const gain = ctx.createGain();
		osc.type = "sine";
		osc.frequency.setValueAtTime(660, now);
		osc.frequency.exponentialRampToValueAtTime(880, now + .18);
		gain.gain.setValueAtTime(.15, now);
		gain.gain.exponentialRampToValueAtTime(.001, now + .6);
		osc.connect(gain);
		gain.connect(ctx.destination);
		osc.start(now);
		osc.stop(now + .62);
	} catch {}
}
function PomodoroTimer() {
	const focusId = useId();
	const shortId = useId();
	const longId = useId();
	const intervalId = useId();
	const [state, setState] = useLocalStorage("pomodoro", INITIAL_STATE);
	const [now, setNow] = useState(() => Date.now());
	const [notifyEnabled, setNotifyEnabled] = useState(false);
	const [notifyNote, setNotifyNote] = useState("");
	const audioCtxRef = useRef(null);
	const originalTitleRef = useRef(typeof document !== "undefined" ? document.title : "ToolsRoom");
	const remainingMs = state.running ? computeRemainingMs(state.endAt, now) : state.pausedRemainingMs;
	const phaseLabel = state.phase === "focus" ? "Focus" : state.phase === "short" ? "Short Break" : "Long Break";
	const advancePhase = useCallback((notify = true) => {
		if (notify) {
			playChime(audioCtxRef);
			if (notifyEnabled && typeof Notification !== "undefined" && Notification.permission === "granted") try {
				new Notification(`${phaseLabel} complete`, { body: "Time for the next Pomodoro phase." });
			} catch {}
		}
		setState((prev) => {
			const next = getNextPhase(prev.phase, prev.completedFocusCount, prev.settings.longBreakInterval);
			const dur = getPhaseDurationMs(next.phase, prev.settings);
			return {
				...prev,
				phase: next.phase,
				completedFocusCount: next.completedFocusCount,
				running: false,
				endAt: null,
				pausedRemainingMs: dur
			};
		});
	}, [
		notifyEnabled,
		phaseLabel,
		setState
	]);
	useEffect(() => {
		if (!state.running) return void 0;
		const id = setInterval(() => {
			const current = Date.now();
			setNow(current);
			if (state.endAt && current >= state.endAt) advancePhase(true);
		}, 250);
		return () => clearInterval(id);
	}, [
		state.running,
		state.endAt,
		advancePhase
	]);
	useEffect(() => {
		if (typeof document === "undefined") return void 0;
		const saved = originalTitleRef.current;
		document.title = `${formatMmSs(remainingMs)} · ${phaseLabel} — ToolsRoom`;
		return () => {
			document.title = saved;
		};
	}, [remainingMs, phaseLabel]);
	const handleStartOrResume = () => {
		try {
			const AudioCtx = window.AudioContext || window.webkitAudioContext;
			if (AudioCtx && !audioCtxRef.current) audioCtxRef.current = new AudioCtx();
			if (audioCtxRef.current?.state === "suspended") audioCtxRef.current.resume();
		} catch {}
		const current = Date.now();
		setNow(current);
		setState((prev) => ({
			...prev,
			running: true,
			endAt: current + (prev.pausedRemainingMs || getPhaseDurationMs(prev.phase, prev.settings))
		}));
	};
	const handlePause = () => {
		const current = Date.now();
		setState((prev) => ({
			...prev,
			running: false,
			pausedRemainingMs: computeRemainingMs(prev.endAt, current),
			endAt: null
		}));
	};
	const handleReset = () => {
		setState((prev) => ({
			...prev,
			running: false,
			endAt: null,
			pausedRemainingMs: getPhaseDurationMs(prev.phase, prev.settings)
		}));
	};
	const updateSetting = (key, rawVal) => {
		const clamped = clampMinutes(rawVal, DEFAULT_SETTINGS[key]);
		setState((prev) => {
			const nextSettings = {
				...prev.settings,
				[key]: clamped
			};
			const nextPaused = prev.running ? prev.pausedRemainingMs : getPhaseDurationMs(prev.phase, nextSettings);
			return {
				...prev,
				settings: nextSettings,
				pausedRemainingMs: nextPaused
			};
		});
	};
	const handleToggleNotifications = async () => {
		if (notifyEnabled) {
			setNotifyEnabled(false);
			setNotifyNote("");
			return;
		}
		if (typeof Notification === "undefined") {
			setNotifyNote("Browser notifications are unavailable here; the Web Audio chime will still play.");
			return;
		}
		try {
			if (await Notification.requestPermission() === "granted") {
				setNotifyEnabled(true);
				setNotifyNote("Desktop notifications enabled.");
			} else {
				setNotifyEnabled(false);
				setNotifyNote("Notification permission was denied; the timer and audio chime still work.");
			}
		} catch {
			setNotifyNote("Could not request notifications; audio chime remains active.");
		}
	};
	return /* @__PURE__ */ jsxs("div", {
		className: "space-y-6",
		children: [/* @__PURE__ */ jsxs(ToolPanel, {
			title: phaseLabel,
			actions: /* @__PURE__ */ jsxs("button", {
				type: "button",
				onClick: handleToggleNotifications,
				"aria-pressed": notifyEnabled,
				className: `inline-flex min-h-[40px] items-center gap-2 rounded-[10px] border px-3.5 py-2 text-sm font-medium ${notifyEnabled ? "border-primary/40 bg-accent-soft text-primary" : "border-line bg-surface-muted text-ink hover:border-ink/30"}`,
				children: [/* @__PURE__ */ jsx(Bell, {
					className: "h-4 w-4",
					"aria-hidden": "true"
				}), notifyEnabled ? "Alerts on" : "Enable alerts"]
			}),
			children: [/* @__PURE__ */ jsxs("div", {
				className: "text-center",
				children: [
					(() => {
						const totalMs = getPhaseDurationMs(state.phase, state.settings);
						const progress = totalMs > 0 ? Math.min(1, Math.max(0, 1 - remainingMs / totalMs)) : 0;
						const radius = 92;
						const circumference = 2 * Math.PI * radius;
						const dashOffset = circumference * (1 - progress);
						return /* @__PURE__ */ jsxs("div", {
							className: "relative mx-auto flex h-52 w-52 items-center justify-center",
							children: [/* @__PURE__ */ jsxs("svg", {
								className: "h-full w-full -rotate-90",
								viewBox: "0 0 208 208",
								"aria-hidden": "true",
								children: [/* @__PURE__ */ jsx("circle", {
									cx: "104",
									cy: "104",
									r: radius,
									fill: "none",
									stroke: "currentColor",
									strokeOpacity: "0.12",
									strokeWidth: "10"
								}), /* @__PURE__ */ jsx("circle", {
									cx: "104",
									cy: "104",
									r: radius,
									fill: "none",
									stroke: state.phase === "focus" ? "#D9623B" : "#0E6251",
									strokeWidth: "10",
									strokeDasharray: circumference,
									strokeDashoffset: dashOffset,
									strokeLinecap: "round",
									style: { transition: "stroke-dashoffset 250ms linear" }
								})]
							}), /* @__PURE__ */ jsxs("div", {
								className: "absolute inset-0 flex flex-col items-center justify-center",
								children: [/* @__PURE__ */ jsx("p", {
									"aria-live": "off",
									className: "font-mono text-5xl font-bold tabular-nums tracking-tight text-ink",
									children: formatMmSs(remainingMs)
								}), /* @__PURE__ */ jsx("p", {
									className: "mt-1 text-xs font-semibold text-muted",
									children: phaseLabel
								})]
							})]
						});
					})(),
					/* @__PURE__ */ jsxs("p", {
						className: "mt-2 text-sm text-muted",
						children: ["Completed focus sessions: ", /* @__PURE__ */ jsx("strong", {
							className: "text-ink",
							children: state.completedFocusCount
						})]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "mt-6 flex flex-wrap items-center justify-center gap-3",
						children: [
							/* @__PURE__ */ jsxs("button", {
								type: "button",
								onClick: state.running ? handlePause : handleStartOrResume,
								className: `th-btn inline-flex min-h-[44px] items-center gap-2 rounded-[10px] border px-6 py-2.5 font-medium ${state.running ? "border-primary/40 bg-accent-soft text-primary" : "border-primary bg-primary text-[#FAF8F4] dark:text-[#0A0E0D]"}`,
								children: [/* @__PURE__ */ jsx(AnimatePresence, {
									mode: "wait",
									initial: false,
									children: state.running ? /* @__PURE__ */ jsx(m.span, {
										initial: {
											opacity: 0,
											scale: .75,
											rotate: -15
										},
										animate: {
											opacity: 1,
											scale: 1,
											rotate: 0
										},
										exit: {
											opacity: 0,
											scale: .75,
											rotate: 15
										},
										transition: {
											duration: .15,
											ease: [
												.23,
												1,
												.32,
												1
											]
										},
										className: "inline-flex",
										children: /* @__PURE__ */ jsx(Pause, {
											className: "h-4 w-4",
											strokeWidth: 1.75,
											"aria-hidden": "true"
										})
									}, "pause") : /* @__PURE__ */ jsx(m.span, {
										initial: {
											opacity: 0,
											scale: .75,
											rotate: 15
										},
										animate: {
											opacity: 1,
											scale: 1,
											rotate: 0
										},
										exit: {
											opacity: 0,
											scale: .75,
											rotate: -15
										},
										transition: {
											duration: .15,
											ease: [
												.23,
												1,
												.32,
												1
											]
										},
										className: "inline-flex",
										children: /* @__PURE__ */ jsx(Play, {
											className: "h-4 w-4",
											strokeWidth: 1.75,
											"aria-hidden": "true"
										})
									}, "play")
								}), /* @__PURE__ */ jsx("span", { children: state.running ? "Pause" : remainingMs < getPhaseDurationMs(state.phase, state.settings) ? "Resume" : "Start" })]
							}),
							/* @__PURE__ */ jsxs("button", {
								type: "button",
								onClick: () => advancePhase(false),
								className: "th-btn inline-flex min-h-[44px] items-center gap-2 rounded-[10px] border border-line bg-bg px-4 py-2.5 font-medium text-ink hover:border-line-strong",
								children: [/* @__PURE__ */ jsx(SkipForward, {
									className: "h-4 w-4",
									strokeWidth: 1.5,
									"aria-hidden": "true"
								}), "Skip"]
							}),
							/* @__PURE__ */ jsxs("button", {
								type: "button",
								onClick: handleReset,
								className: "inline-flex min-h-[44px] items-center gap-2 rounded-[12px] border-[1.5px] border-line bg-bg px-4 py-2.5 font-semibold text-ink hover:border-ink",
								children: [/* @__PURE__ */ jsx(RotateCcw, {
									className: "h-4 w-4",
									"aria-hidden": "true"
								}), "Reset"]
							})
						]
					})
				]
			}), notifyNote && /* @__PURE__ */ jsx(StatusMessage, {
				tone: "info",
				className: "mt-4",
				children: notifyNote
			})]
		}), /* @__PURE__ */ jsxs(ToolPanel, {
			title: "Durations (minutes, 1–180)",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
				children: [
					/* @__PURE__ */ jsx(Field, {
						id: focusId,
						label: "Focus",
						children: /* @__PURE__ */ jsx(NumberInput, {
							id: focusId,
							value: state.settings.focusMinutes,
							min: "1",
							max: "180",
							step: "1",
							onChange: (e) => updateSetting("focusMinutes", e.target.value)
						})
					}),
					/* @__PURE__ */ jsx(Field, {
						id: shortId,
						label: "Short Break",
						children: /* @__PURE__ */ jsx(NumberInput, {
							id: shortId,
							value: state.settings.shortBreakMinutes,
							min: "1",
							max: "180",
							step: "1",
							onChange: (e) => updateSetting("shortBreakMinutes", e.target.value)
						})
					}),
					/* @__PURE__ */ jsx(Field, {
						id: longId,
						label: "Long Break",
						children: /* @__PURE__ */ jsx(NumberInput, {
							id: longId,
							value: state.settings.longBreakMinutes,
							min: "1",
							max: "180",
							step: "1",
							onChange: (e) => updateSetting("longBreakMinutes", e.target.value)
						})
					}),
					/* @__PURE__ */ jsx(Field, {
						id: intervalId,
						label: "Long Break Every",
						children: /* @__PURE__ */ jsx(NumberInput, {
							id: intervalId,
							value: state.settings.longBreakInterval,
							min: "1",
							max: "12",
							step: "1",
							onChange: (e) => updateSetting("longBreakInterval", e.target.value)
						})
					})
				]
			}), /* @__PURE__ */ jsxs("div", {
				className: "mt-4 grid gap-3 sm:grid-cols-3",
				children: [
					/* @__PURE__ */ jsx(ResultStat, {
						label: "Current Phase",
						value: phaseLabel
					}),
					/* @__PURE__ */ jsx(ResultStat, {
						label: "Status",
						value: state.running ? "Running" : "Paused"
					}),
					/* @__PURE__ */ jsx(ResultStat, {
						label: "Next Long Break",
						value: `Every ${state.settings.longBreakInterval} sessions`
					})
				]
			})]
		})]
	});
}
export { PomodoroTimer as default };
