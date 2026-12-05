import { describe, expect, it } from "vitest";
import { calculateAccuracy } from "../metrics/accuracy";

describe("calculateAccuracy", () => {
  it("returns 100 for identical text", () => {
    expect(calculateAccuracy("hello", "hello")).toBe(100);
  });

  it("calculates accuracy when a character is substituted", () => {
    expect(calculateAccuracy("hello", "healo")).toBe(80);
  });

  it("accounts for an extra character", () => {
    expect(calculateAccuracy("hello", "helloo")).toBeCloseTo(83.33, 2);
  });

  it("accounts for a missing character", () => {
    expect(calculateAccuracy("hello", "helo")).toBe(80);
  });

  it("returns 100 when both strings are empty", () => {
    expect(calculateAccuracy("", "")).toBe(100);
  });

  it("returns 0 when one string is empty", () => {
    expect(calculateAccuracy("hello", "")).toBe(0);
  });
});