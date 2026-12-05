import { describe, expect, it } from "vitest";

import {
  createTypingExercise,
  handleExerciseKeyboardInput,
  pauseTypingExercise,
} from "../domain/typing-exercise-controller";

import { createTypingExerciseViewModel } from "../metrics/typing-exercise-view-model";

describe("Typing exercise view model", () => {
  it("creates the initial view model", () => {
    const exercise = createTypingExercise("cat", 1000);

    const view = createTypingExerciseViewModel(exercise, 2000);

    expect(view.characters).toEqual([
      "current",
      "pending",
      "pending",
    ]);

    expect(view.progressPercentage).toBe(0);
    expect(view.isPaused).toBe(false);
    expect(view.isCompleted).toBe(false);
  });

  it("updates character statuses after typing", () => {
    let exercise = createTypingExercise("cat", 1000);

    exercise = handleExerciseKeyboardInput(
      exercise,
      { key: "c" },
      1100,
    );

    const view = createTypingExerciseViewModel(exercise, 2000);

    expect(view.characters).toEqual([
      "correct",
      "current",
      "pending",
    ]);

    expect(view.progressPercentage).toBeCloseTo(33.33, 2);
  });

  it("reports incorrect characters", () => {
    let exercise = createTypingExercise("cat", 1000);

    exercise = handleExerciseKeyboardInput(
      exercise,
      { key: "x" },
      1100,
    );

    const view = createTypingExerciseViewModel(exercise, 2000);

    expect(view.characters[0]).toBe("incorrect");
    expect(view.incorrectKeystrokes).toBe(1);
  });

  it("reports pause status", () => {
    const exercise = createTypingExercise("cat", 1000);
    const paused = pauseTypingExercise(exercise, 2000);

    const view = createTypingExerciseViewModel(paused, 5000);

    expect(view.isPaused).toBe(true);
    expect(view.elapsedMs).toBe(1000);
  });

  it("calculates elapsed active time", () => {
    const exercise = createTypingExercise("cat", 1000);

    const view = createTypingExerciseViewModel(exercise, 6000);

    expect(view.elapsedMs).toBe(5000);
  });
});