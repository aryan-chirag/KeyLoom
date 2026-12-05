import { describe, expect, it } from "vitest";
import { createTypingInputState, processTypingInput } from "../domain/input-engine";
import { calculateLiveProgress } from "../metrics/live-progress";

describe("calculateLiveProgress", () => {
  it("returns initial progress for an untouched session", () => {
    const input = createTypingInputState("hello");

    expect(calculateLiveProgress(input, 1000)).toEqual({
      progressPercentage: 0,
      correctKeystrokes: 0,
      incorrectKeystrokes: 0,
      totalKeystrokes: 0,
      accuracy: 100,
      grossWpm: 0,
      charactersPerMinute: 0,
    });
  });

  it("calculates progress after correct typing", () => {
    let input = createTypingInputState("hello");

    input = processTypingInput(input, {
      type: "insert",
      text: "he",
    });

    const result = calculateLiveProgress(input, 60000);

    expect(result.progressPercentage).toBe(40);
    expect(result.correctKeystrokes).toBe(2);
    expect(result.incorrectKeystrokes).toBe(0);
    expect(result.totalKeystrokes).toBe(2);
    expect(result.accuracy).toBe(100);
  });

  it("includes incorrect keystrokes in accuracy", () => {
    let input = createTypingInputState("hello");

    input = processTypingInput(input, {
      type: "insert",
      text: "hex",
    });

    const result = calculateLiveProgress(input, 60000);

    expect(result.correctKeystrokes).toBe(2);
    expect(result.incorrectKeystrokes).toBe(1);
    expect(result.totalKeystrokes).toBe(3);
    expect(result.accuracy).toBeCloseTo(66.67, 2);
  });

  it("does not exceed 100 percent progress", () => {
    let input = createTypingInputState("cat");

    input = processTypingInput(input, {
      type: "insert",
      text: "cats",
    });

    const result = calculateLiveProgress(input, 60000);

    expect(result.progressPercentage).toBe(100);
  });

  it("calculates typing speed", () => {
    let input = createTypingInputState("hello");

    input = processTypingInput(input, {
      type: "insert",
      text: "hello",
    });

    const result = calculateLiveProgress(input, 60000);

    expect(result.grossWpm).toBe(1);
    expect(result.charactersPerMinute).toBe(5);
  });

  it("handles Unicode character counts", () => {
    let input = createTypingInputState("café");

    input = processTypingInput(input, {
      type: "insert",
      text: "caf",
    });

    const result = calculateLiveProgress(input, 60000);

    expect(result.progressPercentage).toBe(75);
  });
});