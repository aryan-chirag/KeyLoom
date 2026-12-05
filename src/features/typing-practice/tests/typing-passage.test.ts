import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { TypingPassage } from "../components/typing-passage";

describe("TypingPassage", () => {
  it("renders the target text", () => {
    const html = renderToStaticMarkup(
      TypingPassage({
        targetText: "cat",
        characters: ["current", "pending", "pending"],
      }),
    );

    expect(html).toContain("c");
    expect(html).toContain("a");
    expect(html).toContain("t");
  });

  it("applies character status classes", () => {
    const html = renderToStaticMarkup(
      TypingPassage({
        targetText: "cat",
        characters: ["correct", "incorrect", "current"],
      }),
    );

    expect(html).toContain("typing-character--correct");
    expect(html).toContain("typing-character--incorrect");
    expect(html).toContain("typing-character--current");
  });

  it("preserves spaces in the passage", () => {
    const html = renderToStaticMarkup(
      TypingPassage({
        targetText: "hi there",
        characters: Array(8).fill("pending"),
      }),
    );

    expect(html).toContain("space: pending");
  });

  it("handles an empty passage", () => {
    const html = renderToStaticMarkup(
      TypingPassage({
        targetText: "",
        characters: [],
      }),
    );

    expect(html).toContain('class="typing-passage"');
  });
});