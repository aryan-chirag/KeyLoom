import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { TypingStats } from "../components/typing-stats";

describe("TypingStats", () => {
  const defaultProps = {
    grossWpm: 45.6,
    accuracy: 96.78,
    progressPercentage: 50,
    elapsedMs: 65000,
  };

  it("renders all statistics", () => {
    const html = renderToStaticMarkup(
      TypingStats(defaultProps),
    );

    expect(html).toContain("WPM");
    expect(html).toContain("Accuracy");
    expect(html).toContain("Progress");
    expect(html).toContain("Time");
  });

  it("rounds WPM to a whole number", () => {
    const html = renderToStaticMarkup(
      TypingStats(defaultProps),
    );

    expect(html).toContain(">46</span>");
  });

  it("formats accuracy to one decimal place", () => {
    const html = renderToStaticMarkup(
      TypingStats(defaultProps),
    );

    expect(html).toContain("96.8%");
  });

  it("formats elapsed time as minutes and seconds", () => {
    const html = renderToStaticMarkup(
      TypingStats(defaultProps),
    );

    expect(html).toContain("01:05");
  });

  it("handles zero values", () => {
    const html = renderToStaticMarkup(
      TypingStats({
        grossWpm: 0,
        accuracy: 0,
        progressPercentage: 0,
        elapsedMs: 0,
      }),
    );

    expect(html).toContain("00:00");
    expect(html).toContain("0.0%");
    expect(html).toContain(">0</span>");
  });
});