import { describe, expect, it } from "vitest";

import {
  createTypingExercise,
  handleExerciseKeyboardInput,
  pauseTypingExercise,
  resumeTypingExercise,
} from "../domain/typing-exercise-controller";

describe("Typing exercise controller", () => {
  it("creates a typing exercise", () => {
    const exercise = createTypingExercise("cat", 1000);

    expect(exercise.session.session.targetText).toBe("cat");
    expect(exercise.clock.startedAt).toBe(1000);
  });

  it("processes keyboard input", () => {
    const exercise = createTypingExercise("cat", 1000);

    const updated = handleExerciseKeyboardInput(
      exercise,
      { key: "c" },
      1100,
    );

    expect(updated.session.session.typedText).toBe("c");
  });

  it("ignores unsupported keyboard input", () => {
    const exercise = createTypingExercise("cat", 1000);

    const updated = handleExerciseKeyboardInput(
      exercise,
      { key: "ArrowLeft" },
      1100,
    );

    expect(updated).toBe(exercise);
  });

  it("pauses the exercise clock", () => {
    const exercise = createTypingExercise("cat", 1000);

    const paused = pauseTypingExercise(exercise, 2000);

    expect(paused.clock.pausedAt).toBe(2000);
  });

  it("ignores keyboard input while paused", () => {
    const exercise = createTypingExercise("cat", 1000);
    const paused = pauseTypingExercise(exercise, 2000);

    const updated = handleExerciseKeyboardInput(
      paused,
      { key: "c" },
      2500,
    );

    expect(updated).toBe(paused);
  });

  it("resumes the exercise", () => {
    const exercise = createTypingExercise("cat", 1000);
    const paused = pauseTypingExercise(exercise, 2000);
    const resumed = resumeTypingExercise(paused, 4000);

    expect(resumed.clock.pausedAt).toBeNull();
    expect(resumed.clock.accumulatedPauseMs).toBe(2000);
  });

  it("does not change a completed exercise", () => {
    let exercise = createTypingExercise("cat", 1000);

    exercise = handleExerciseKeyboardInput(
      exercise,
      { key: "c" },
      1100,
    );

    exercise = handleExerciseKeyboardInput(
      exercise,
      { key: "a" },
      1200,
    );

    exercise = handleExerciseKeyboardInput(
      exercise,
      { key: "t" },
      1300,
    );

    const completed = handleExerciseKeyboardInput(
      exercise,
      { key: "x" },
      1400,
    );

    expect(completed).toBe(exercise);
    expect(completed.session.session.status).toBe("completed");
  });
});