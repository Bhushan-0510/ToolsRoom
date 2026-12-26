import { describe, expect, it } from "vitest";
import { calculateGst } from "./logic.js";

describe("calculateGst", () => {
  it("adds 18% GST to 1000 with exact 90 + 90 CGST/SGST split", () => {
    const res = calculateGst({ amount: 1000, rate: 18, mode: "add", supplyType: "intra" });
    expect(res.ok).toBe(true);
    expect(res.basePaise).toBe(100000);
    expect(res.taxPaise).toBe(18000);
    expect(res.totalPaise).toBe(118000);
    expect(res.cgstPaise).toBe(9000);
    expect(res.sgstPaise).toBe(9000);
  });

  it("removes 18% GST from 1180 to yield 1000", () => {
    const res = calculateGst({ amount: 1180, rate: 18, mode: "remove", supplyType: "intra" });
    expect(res.ok).toBe(true);
    expect(res.basePaise).toBe(100000);
    expect(res.taxPaise).toBe(18000);
  });

  it("ensures odd-paise CGST + SGST sums exactly to total tax", () => {
    const res = calculateGst({ amount: 10.01, rate: 5, mode: "add", supplyType: "intra" });
    expect(res.ok).toBe(true);
    expect(res.cgstPaise + res.sgstPaise).toBe(res.taxPaise);
  });

  it("handles inter-state IGST", () => {
    const res = calculateGst({ amount: 1000, rate: 18, mode: "add", supplyType: "inter" });
    expect(res.ok).toBe(true);
    expect(res.igstPaise).toBe(18000);
    expect(res.cgstPaise).toBe(0);
    expect(res.sgstPaise).toBe(0);
  });

  it("rejects negative or non-numeric input", () => {
    expect(calculateGst({ amount: -50, rate: 18 }).ok).toBe(false);
    expect(calculateGst({ amount: "abc", rate: 18 }).ok).toBe(false);
    expect(calculateGst({ amount: 100, rate: 120 }).ok).toBe(false);
  });
});
