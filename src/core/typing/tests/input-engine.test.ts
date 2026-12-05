import { describe, expect, it } from "vitest";
import {
  createTypingInputState,
  processTypingInput,
} from "../domain/input-engine";

describe("createTypingInputState", () => {
  it("creates an empty typing state", () => {
    const state = createTypingInputState("hello");

    expect(state.typedText).toBe("");
    expect(state.status).toBe("in-progress");
    expect(state.correctKeystrokes).toBe(0);
    expect(state.incorrectKeystrokes).toBe(0);
  });

  it("rejects empty target text", () => {
    expect(() => createTypingInputState("")).toThrow(
      "Target text cannot be empty.",
    );
  });
});

describe("processTypingInput", () => {
  it("accepts correct characters", () => {
    let state = createTypingInputState("hello");

    state = processTypingInput(state, {
      type: "insert",
      text: "hel",
    });

    expect(state.typedText).toBe("hel");
    expect(state.correctKeystrokes).toBe(3);
    expect(state.incorrectKeystrokes).toBe(0);
  });

  it("detects incorrect characters", () => {
    let state = createTypingInputState("hello");

    state = processTypingInput(state, {
      type: "insert",
      text: "healo",
    });

    expect(state.incorrectKeystrokes).toBe(1);
    expect(state.status).toBe("in-progress");
  });

  it("handles backspace", () => {
    let state = createTypingInputState("hello");

    state = processTypingInput(state, {
      type: "insert",
      text: "hel",
    });

    state = processTypingInput(state, {
      type: "backspace",
    });

    expect(state.typedText).toBe("he");
    expect(state.backspaces).toBe(1);
  });

  it("tracks corrected mistakes", () => {
    let state = createTypingInputState("hello");

    state = processTypingInput(state, {
      type: "insert",
      text: "hea",
    });

    state = processTypingInput(state, {
      type: "backspace",
    });

    state = processTypingInput(state, {
      type: "insert",
      text: "l",
    });

    expect(state.typedText).toBe("hel");
    expect(state.incorrectKeystrokes).toBe(1);
    expect(state.correctedErrors).toBe(1);
  });

  it("does not count backspace when text is empty", () => {
    const state = createTypingInputState("hello");

    const updated = processTypingInput(state, {
      type: "backspace",
    });

    expect(updated.backspaces).toBe(0);
  });

  it("completes when the target text is entered correctly", () => {
    let state = createTypingInputState("cat");

    state = processTypingInput(state, {
      type: "insert",
      text: "cat",
    });

    expect(state.status).toBe("completed");
  });

  it("ignores input after completion", () => {
    let state = createTypingInputState("cat");

    state = processTypingInput(state, {
      type: "insert",
      text: "cat",
    });

    const updated = processTypingInput(state, {
      type: "insert",
      text: "x",
    });

    expect(updated).toBe(state);
    expect(updated.typedText).toBe("cat");
  });

  it("handles Unicode characters", () => {
    let state = createTypingInputState("😀a");

    state = processTypingInput(state, {
      type: "insert",
      text: "😀",
    });

    expect(state.correctKeystrokes).toBe(1);
    expect(state.typedText).toBe("😀");
  });

  it("does not mutate the original state", () => {
    const original = createTypingInputState("hello");

    const updated = processTypingInput(original, {
      type: "insert",
      text: "h",
    });

    expect(original.typedText).toBe("");
    expect(updated.typedText).toBe("h");
  });
});