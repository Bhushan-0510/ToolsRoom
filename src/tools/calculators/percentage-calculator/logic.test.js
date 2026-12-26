import { describe, expect, it } from "vitest";
import { calculatePercentage } from "./logic.js";

describe("calculatePercentage", () => {
  it("computes 20% of 150 = 30", () => {
    const res = calculatePercentage({ mode: "percent-of", a: 20, b: 150 });
    expect(res.ok).toBe(true);
    expect(res.value).toBe(30);
  });

  it("computes X is what % of Y", () => {
    const res = calculatePercentage({ mode: "what-percent", a: 25, b: 200 });
    expect(res.ok).toBe(true);
    expect(res.value).toBe(12.5);
  });

  it("computes % change from 50 to 75 = +50% and handles negative base via |A|", () => {
    const res = calculatePercentage({ mode: "percent-change", a: 50, b: 75 });
    expect(res.ok).toBe(true);
    expect(res.value).toBe(50);
    expect(res.formatted).toBe("+50%");

    const neg = calculatePercentage({ mode: "percent-change", a: -100, b: -50 });
    expect(neg.ok).toBe(true);
    expect(neg.value).toBe(50);
  });

  it("handles zero divisor without Infinity or NaN", () => {
    const res1 = calculatePercentage({ mode: "what-percent", a: 10, b: 0 });
    expect(res1.ok).toBe(false);
    const res2 = calculatePercentage({ mode: "percent-change", a: 0, b: 50 });
    expect(res2.ok).toBe(false);
  });

  it("adds and subtracts X%", () => {
    expect(calculatePercentage({ mode: "adjust", a: 200, b: 15, adjustOp: "add" }).value).toBe(230);
    expect(calculatePercentage({ mode: "adjust", a: 200, b: 15, adjustOp: "subtract" }).value).toBe(170);
  });
});
