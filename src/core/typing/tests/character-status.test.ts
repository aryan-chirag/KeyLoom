import { describe, expect, it } from "vitest";
import { getCharacterStatuses } from "../metrics/character-status";

describe("getCharacterStatuses", () => {
  it("marks all untyped characters as pending except the current one", () => {
    expect(getCharacterStatuses("hello", "")).toEqual([
      "current",
      "pending",
      "pending",
      "pending",
      "pending",
    ]);
  });

  it("marks correctly typed characters", () => {
    expect(getCharacterStatuses("hello", "hel")).toEqual([
      "correct",
      "correct",
      "correct",
      "current",
      "pending",
    ]);
  });

  it("marks incorrectly typed characters", () => {
    expect(getCharacterStatuses("hello", "hex")).toEqual([
      "correct",
      "correct",
      "incorrect",
      "current",
      "pending",
    ]);
  });

  it("marks extra characters", () => {
    expect(getCharacterStatuses("cat", "cats")).toEqual([
      "correct",
      "correct",
      "correct",
      "extra",
    ]);
  });

  it("handles completely typed text", () => {
    expect(getCharacterStatuses("cat", "cat")).toEqual([
      "correct",
      "correct",
      "correct",
    ]);
  });

  it("handles Unicode characters", () => {
    expect(getCharacterStatuses("café", "caf")).toEqual([
      "correct",
      "correct",
      "correct",
      "current",
    ]);
  });

  it("handles empty target text", () => {
    expect(getCharacterStatuses("", "abc")).toEqual([
      "extra",
      "extra",
      "extra",
    ]);
  });
});