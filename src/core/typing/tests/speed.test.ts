import { describe, expect, it } from "vitest";
import { calculateTypingSpeed } from "../metrics/speed";

describe("calculateTypingSpeed", () => {
  it("calculates speed for a one-minute session", () => {
    const result = calculateTypingSpeed("hello", 60_000);

    expect(result.grossWpm).toBe(1);
    expect(result.charactersPerMinute).toBe(5);
  });

  it("calculates speed for a thirty-second session", () => {
    const result = calculateTypingSpeed("hello", 30_000);

    expect(result.grossWpm).toBe(2);
    expect(result.charactersPerMinute).toBe(10);
  });

  it("counts spaces and punctuation", () => {
    const result = calculateTypingSpeed("hi there!", 60_000);

    expect(result.charactersPerMinute).toBe(9);
    expect(result.grossWpm).toBe(1.8);
  });

  it("returns zero speed for an empty string", () => {
    const result = calculateTypingSpeed("", 60_000);

    expect(result.grossWpm).toBe(0);
    expect(result.charactersPerMinute).toBe(0);
  });

  it("returns zero speed when elapsed time is zero", () => {
    const result = calculateTypingSpeed("hello", 0);

    expect(result.grossWpm).toBe(0);
    expect(result.charactersPerMinute).toBe(0);
  });

  it("returns zero speed for negative elapsed time", () => {
    const result = calculateTypingSpeed("hello", -1000);

    expect(result.grossWpm).toBe(0);
    expect(result.charactersPerMinute).toBe(0);
  });

  it("handles Unicode characters", () => {
    const result = calculateTypingSpeed("😀😀", 60_000);

    expect(result.charactersPerMinute).toBe(2);
    expect(result.grossWpm).toBe(0.4);
  });
});