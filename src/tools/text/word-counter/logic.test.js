import { describe, expect, it } from "vitest";
import { countTextStats } from "./logic.js";

describe("countTextStats", () => {
  it("returns all zeros for empty input", () => {
    expect(countTextStats("")).toEqual({
      words: 0,
      characters: 0,
      charactersNoSpaces: 0,
      sentences: 0,
      paragraphs: 0,
      readingMinutes: 0,
    });
  });

  it("counts 'Hello, world!' as 2 words", () => {
    const res = countTextStats("Hello, world!");
    expect(res.words).toBe(2);
    expect(res.sentences).toBe(1);
    expect(res.paragraphs).toBe(1);
  });

  it("counts emoji as a single grapheme character", () => {
    const res = countTextStats("Hi 👋🏽");
    expect(res.characters).toBe(4);
    expect(res.charactersNoSpaces).toBe(3);
  });

  it("supports Devanagari text", () => {
    const res = countTextStats("नमस्ते दुनिया।");
    expect(res.words).toBe(2);
    expect(res.sentences).toBe(1);
  });
});
