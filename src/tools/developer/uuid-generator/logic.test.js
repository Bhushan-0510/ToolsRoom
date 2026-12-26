import { describe, expect, it } from "vitest";
import { generateUuids } from "./logic.js";

const UUID_V4_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;

describe("generateUuids", () => {
  it("generates 1000 unique valid v4 UUIDs", () => {
    const res = generateUuids({ count: 1000 });
    expect(res.ok).toBe(true);
    expect(res.values).toHaveLength(1000);
    const set = new Set(res.values);
    expect(set.size).toBe(1000);
    for (const u of res.values) {
      expect(u).toMatch(UUID_V4_RE);
    }
  });

  it("supports uppercase and removing hyphens", () => {
    const res = generateUuids({ count: 2, uppercase: true, noHyphens: true });
    expect(res.ok).toBe(true);
    expect(res.values[0]).toMatch(/^[0-9A-F]{32}$/);
  });

  it("rejects counts outside 1-1000", () => {
    expect(generateUuids({ count: 0 }).ok).toBe(false);
    expect(generateUuids({ count: 1001 }).ok).toBe(false);
  });
});
