import { describe, expect, it } from "vitest";
import { categories } from "./categories.js";
import { tools } from "./tools.js";
import { validateRegistry } from "./validate.js";

const validSample = {
  id: "sample-tool",
  name: "Sample Tool",
  action: "Test a sample tool",
  example: "1 + 1 = 2",
  description: "A valid sample tool description.",
  category: "calculators",
  route: "/tools/sample-tool",
  component: "calculators/sample-tool",
  keywords: ["sample", "test", "calc"],
  icon: "Calculator",
  featured: false,
  popular: false,
  isActive: true,
  dateAdded: "2026-12-26",
  seo: { title: "Sample", description: "Sample description" },
  content: { howItWorks: "Works locally.", faq: [] },
};

describe("registry validator", () => {
  it("accepts all current active tools", () => {
    const { errors } = validateRegistry(tools, categories);
    expect(errors).toEqual([]);
  });

  it("rejects non-kebab-case id", () => {
    const { errors } = validateRegistry([{ ...validSample, id: "SampleTool" }], categories);
    expect(errors.some((e) => e.includes("kebab-case"))).toBe(true);
  });

  it("rejects duplicate id and route", () => {
    const { errors } = validateRegistry([validSample, { ...validSample }], categories);
    expect(errors.some((e) => e.includes("duplicate id"))).toBe(true);
    expect(errors.some((e) => e.includes("duplicate route"))).toBe(true);
  });

  it("rejects mismatched route", () => {
    const { errors } = validateRegistry([{ ...validSample, route: "/tools/other" }], categories);
    expect(errors.some((e) => e.includes("route must equal"))).toBe(true);
  });

  it("rejects unknown category and icon", () => {
    const { errors } = validateRegistry(
      [{ ...validSample, category: "nope", icon: "NopeIcon" }],
      categories
    );
    expect(errors.some((e) => e.includes("unknown category"))).toBe(true);
    expect(errors.some((e) => e.includes("unknown icon"))).toBe(true);
  });

  it("rejects description over 160 chars", () => {
    const { errors } = validateRegistry(
      [{ ...validSample, description: "a".repeat(161) }],
      categories
    );
    expect(errors.some((e) => e.includes("160 characters"))).toBe(true);
  });

  it("rejects fewer than 3 keywords", () => {
    const { errors } = validateRegistry([{ ...validSample, keywords: ["one", "two"] }], categories);
    expect(errors.some((e) => e.includes("at least 3"))).toBe(true);
  });

  it("rejects invalid ISO date", () => {
    const { errors } = validateRegistry([{ ...validSample, dateAdded: "2026-02-30" }], categories);
    expect(errors.some((e) => e.includes("YYYY-MM-DD"))).toBe(true);
  });

  it("rejects missing seo when active", () => {
    const { errors } = validateRegistry([{ ...validSample, seo: undefined }], categories);
    expect(errors.some((e) => e.includes("seo.title"))).toBe(true);
  });

  it("excludes inactive tools from active list while catching broken entries", () => {
    const inactive = { ...validSample, id: "draft-tool", route: "/tools/draft-tool", component: "calculators/draft-tool", isActive: false };
    const broken = { ...validSample, id: "Broken_Id" };
    const { valid, errors } = validateRegistry([inactive, broken], categories);
    expect(valid.filter((t) => t.isActive)).toHaveLength(0);
    expect(valid.some((t) => t.id === "draft-tool")).toBe(true);
    expect(errors.length).toBeGreaterThan(0);
  });

  it("imports every globbed tool module and asserts a default export function", async () => {
    const modules = import.meta.glob("../tools/**/index.jsx");
    const keys = Object.keys(modules);
    expect(keys.length).toBeGreaterThan(0);
    for (const key of keys) {
      const mod = await modules[key]();
      expect(typeof mod.default).toBe("function");
    }
  });
});
