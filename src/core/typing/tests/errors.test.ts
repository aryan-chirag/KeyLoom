import { describe, expect, it } from "vitest";
import { calculateTypingErrors } from "../metrics/errors";

describe("calculateTypingErrors", () => {
  it("returns zero errors for identical text", () => {
    expect(calculateTypingErrors("hello", "hello")).toEqual({
      substitutions: 0,
      insertions: 0,
      deletions: 0,
      totalErrors: 0,
    });
  });

  it("detects substitutions", () => {
    expect(calculateTypingErrors("cat", "car")).toEqual({
      substitutions: 1,
      insertions: 0,
      deletions: 0,
      totalErrors: 1,
    });
  });

  it("detects insertions", () => {
    expect(calculateTypingErrors("cat", "caat")).toEqual({
      substitutions: 0,
      insertions: 1,
      deletions: 0,
      totalErrors: 1,
    });
  });

  it("detects deletions", () => {
    expect(calculateTypingErrors("cat", "ct")).toEqual({
      substitutions: 0,
      insertions: 0,
      deletions: 1,
      totalErrors: 1,
    });
  });

  it("handles multiple types of errors", () => {
    const result = calculateTypingErrors("hello", "hxllo!");

    expect(result.substitutions).toBe(1);
    expect(result.insertions).toBe(1);
    expect(result.deletions).toBe(0);
    expect(result.totalErrors).toBe(2);
  });

  it("handles empty target text", () => {
    const result = calculateTypingErrors("", "abc");

    expect(result.insertions).toBe(3);
    expect(result.totalErrors).toBe(3);
  });

  it("handles empty typed text", () => {
    const result = calculateTypingErrors("abc", "");

    expect(result.deletions).toBe(3);
    expect(result.totalErrors).toBe(3);
  });

  it("handles Unicode characters", () => {
    const result = calculateTypingErrors("😀a", "😀b");

    expect(result.substitutions).toBe(1);
    expect(result.totalErrors).toBe(1);
  });
});