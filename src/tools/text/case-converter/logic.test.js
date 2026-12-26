import { describe, expect, it } from "vitest";
import { convertCase } from "./logic.js";

describe("convertCase", () => {
  it("converts 'hello WORLD example' to Title, camelCase, and kebab-case", () => {
    const input = "hello WORLD example";
    expect(convertCase(input, "title")).toBe("Hello World Example");
    expect(convertCase(input, "camel")).toBe("helloWorldExample");
    expect(convertCase(input, "kebab")).toBe("hello-world-example");
    expect(convertCase(input, "pascal")).toBe("HelloWorldExample");
    expect(convertCase(input, "snake")).toBe("hello_world_example");
  });

  it("preserves line breaks for identifier cases", () => {
    const input = "first line\nsecond line";
    expect(convertCase(input, "camel")).toBe("firstLine\nsecondLine");
    expect(convertCase(input, "kebab")).toBe("first-line\nsecond-line");
  });
});
