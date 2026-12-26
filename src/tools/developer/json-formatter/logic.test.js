import { describe, expect, it } from "vitest";
import { processJson } from "./logic.js";

describe("processJson", () => {
  it("round-trips valid JSON", () => {
    const res = processJson('{"b":2,"a":1}', { mode: "format", indent: "2" });
    expect(res.ok).toBe(true);
    expect(JSON.parse(res.output)).toEqual({ b: 2, a: 1 });
  });

  it("reports line and column for trailing comma in strict mode", () => {
    const res = processJson('{"a":1,}');
    expect(res.ok).toBe(false);
    expect(res.line).toBe(1);
    expect(res.column).toBe(8);
  });

  it("warns on integers exceeding Number.MAX_SAFE_INTEGER", () => {
    const res = processJson('{"id": 9007199254740993}');
    expect(res.ok).toBe(true);
    expect(res.unsafeIntegerWarning).toBe(true);
  });

  it("keeps script strings as plain text", () => {
    const res = processJson('{"html":"<script>alert(1)</script>"}');
    expect(res.ok).toBe(true);
    expect(res.output).toContain("<script>alert(1)</script>");
  });
});
