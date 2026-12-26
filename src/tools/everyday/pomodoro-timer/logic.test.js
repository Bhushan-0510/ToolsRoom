import { describe, expect, it } from "vitest";
import { computeRemainingMs, formatMmSs, getNextPhase } from "./logic.js";

describe("pomodoro-timer logic", () => {
  it("computes remaining time from endAt timestamp accurately after backgrounding", () => {
    const now = 1_700_000_000_000;
    const endAt = now + 25 * 60_000;
    expect(computeRemainingMs(endAt, now + 10 * 60_000)).toBe(15 * 60_000);
    expect(formatMmSs(15 * 60_000)).toBe("15:00");
    expect(computeRemainingMs(endAt, endAt + 5000)).toBe(0);
  });

  it("cycles focus -> short break -> long break after interval", () => {
    expect(getNextPhase("focus", 0, 4)).toEqual({ phase: "short", completedFocusCount: 1 });
    expect(getNextPhase("short", 1, 4)).toEqual({ phase: "focus", completedFocusCount: 1 });
    expect(getNextPhase("focus", 3, 4)).toEqual({ phase: "long", completedFocusCount: 4 });
  });
});
