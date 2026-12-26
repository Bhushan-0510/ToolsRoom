export const DEFAULT_SETTINGS = {
  focusMinutes: 25,
  shortBreakMinutes: 5,
  longBreakMinutes: 15,
  longBreakInterval: 4,
};

export function clampMinutes(val, fallback) {
  const n = Number(val);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(180, Math.max(1, Math.round(n)));
}

export function getPhaseDurationMs(phase, settings) {
  const s = settings || DEFAULT_SETTINGS;
  if (phase === "short") return clampMinutes(s.shortBreakMinutes, 5) * 60_000;
  if (phase === "long") return clampMinutes(s.longBreakMinutes, 15) * 60_000;
  return clampMinutes(s.focusMinutes, 25) * 60_000;
}

export function computeRemainingMs(endAt, now = Date.now()) {
  if (!endAt) return 0;
  return Math.max(0, endAt - now);
}

export function formatMmSs(ms) {
  const totalSeconds = Math.ceil(Math.max(0, ms) / 1000);
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export function getNextPhase(currentPhase, completedFocusCount, longBreakInterval = 4) {
  if (currentPhase === "focus") {
    const nextCount = completedFocusCount + 1;
    const isLong = nextCount % Math.max(1, longBreakInterval) === 0;
    return {
      phase: isLong ? "long" : "short",
      completedFocusCount: nextCount,
    };
  }
  return {
    phase: "focus",
    completedFocusCount,
  };
}
