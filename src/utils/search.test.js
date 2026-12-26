import { describe, expect, it } from "vitest";
import { editDistanceWithinOne, searchTools } from "./search.js";

const sampleTools = [
  {
    id: "gst-calculator",
    name: "GST Calculator",
    description: "Add or remove GST and see the split.",
    category: "calculators",
    keywords: ["gst", "tax", "india"],
  },
  {
    id: "json-formatter",
    name: "JSON Formatter",
    description: "Format and validate JSON locally.",
    category: "developer",
    keywords: ["json", "format", "validate"],
  },
  {
    id: "word-counter",
    name: "Word Counter",
    description: "Count words, characters, and reading time.",
    category: "text",
    keywords: ["words", "characters", "counter"],
  },
];

describe("searchTools", () => {
  it("ranks name matches above keyword and description matches", () => {
    const res = searchTools(sampleTools, "json");
    expect(res[0].id).toBe("json-formatter");
  });

  it("supports prefix matching", () => {
    const res = searchTools(sampleTools, "calc");
    expect(res[0].id).toBe("gst-calculator");
  });

  it("supports edit distance 1 typo tolerance for 5+ letter words", () => {
    expect(editDistanceWithinOne("formatter", "formater")).toBe(true);
    const res = searchTools(sampleTools, "formater");
    expect(res[0].id).toBe("json-formatter");
  });

  it("filters by category", () => {
    const res = searchTools(sampleTools, "", "text");
    expect(res.map((t) => t.id)).toEqual(["word-counter"]);
  });
});
