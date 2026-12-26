import { describe, expect, it } from "vitest";
import { calculateAge, getLocalTodayIso } from "./logic.js";

describe("calculateAge", () => {
  it("returns 0 years, 0 months, 0 days for same-day", () => {
    const res = calculateAge("2000-06-15", "2000-06-15");
    expect(res.ok).toBe(true);
    expect(res.years).toBe(0);
    expect(res.months).toBe(0);
    expect(res.days).toBe(0);
    expect(res.totalDays).toBe(0);
    expect(res.daysToNextBirthday).toBe(0);
  });

  it("handles month ends accurately", () => {
    const res = calculateAge("2020-01-31", "2020-03-01");
    expect(res.ok).toBe(true);
    expect(res.years).toBe(0);
    expect(res.months).toBe(1);
    expect(res.days).toBe(1);
  });

  it("treats Feb 29 birthday as Mar 1 in non-leap years", () => {
    const res = calculateAge("2000-02-29", "2025-02-28");
    expect(res.ok).toBe(true);
    expect(res.isLeapBirthday).toBe(true);
    expect(res.nextBirthdayIso).toBe("2025-03-01");
    expect(res.daysToNextBirthday).toBe(1);
  });

  it("rejects future birth dates", () => {
    const res = calculateAge("2030-01-01", "2026-12-26");
    expect(res.ok).toBe(false);
  });

  it("uses local calendar parts consistently across time zones", () => {
    const d1 = new Date(2026, 11, 26, 0, 5, 0);
    const d2 = new Date(2026, 11, 26, 23, 55, 0);
    expect(getLocalTodayIso(d1)).toBe("2026-12-26");
    expect(getLocalTodayIso(d2)).toBe("2026-12-26");
  });
});
