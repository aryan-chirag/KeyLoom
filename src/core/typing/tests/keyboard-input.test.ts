import { describe, expect, it } from "vitest";
import { normalizeKeyboardInput } from "../domain/keyboard-input";

describe("normalizeKeyboardInput", () => {
  it("converts character input into an insert action", () => {
    expect(normalizeKeyboardInput({ key: "a" })).toEqual({
      type: "insert",
      text: "a",
    });
  });

  it("supports uppercase characters", () => {
    expect(normalizeKeyboardInput({ key: "A" })).toEqual({
      type: "insert",
      text: "A",
    });
  });

  it("converts Backspace into a backspace action", () => {
    expect(normalizeKeyboardInput({ key: "Backspace" })).toEqual({
      type: "backspace",
    });
  });

  it("ignores navigation keys", () => {
    expect(normalizeKeyboardInput({ key: "ArrowLeft" })).toBeNull();
    expect(normalizeKeyboardInput({ key: "Enter" })).toBeNull();
    expect(normalizeKeyboardInput({ key: "Tab" })).toBeNull();
  });

  it("ignores Ctrl combinations", () => {
    expect(
      normalizeKeyboardInput({ key: "a", ctrlKey: true }),
    ).toBeNull();
  });

  it("ignores Alt combinations", () => {
    expect(
      normalizeKeyboardInput({ key: "a", altKey: true }),
    ).toBeNull();
  });

  it("ignores Meta combinations", () => {
    expect(
      normalizeKeyboardInput({ key: "a", metaKey: true }),
    ).toBeNull();
  });

  it("ignores input during IME composition", () => {
    expect(
      normalizeKeyboardInput({ key: "a", isComposing: true }),
    ).toBeNull();
  });

  it("supports Unicode characters", () => {
    expect(normalizeKeyboardInput({ key: "é" })).toEqual({
      type: "insert",
      text: "é",
    });
  });
});