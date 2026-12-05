import {
  createTypingSessionController,
  processSessionAction,
  type TypingSessionController,
} from "./typing-session-controller";

import {
  normalizeKeyboardInput,
  type KeyboardInput,
} from "./keyboard-input";

import {
  createSessionClock,
  pauseSessionClock,
  resumeSessionClock,
  type SessionClock,
} from "./session-clock";

export interface TypingExerciseController {
  session: TypingSessionController;
  clock: SessionClock;
}

export function createTypingExercise(
  targetText: string,
  startedAt: number,
): TypingExerciseController {
  return {
    session: createTypingSessionController(targetText, startedAt),
    clock: createSessionClock(startedAt),
  };
}

export function handleExerciseKeyboardInput(
  exercise: TypingExerciseController,
  input: KeyboardInput,
  timestamp: number,
): TypingExerciseController {
  if (
    exercise.clock.pausedAt !== null ||
    exercise.session.input.status === "completed"
  ) {
    return exercise;
  }

  const action = normalizeKeyboardInput(input);

  if (action === null) {
    return exercise;
  }

  return {
    ...exercise,
    session: processSessionAction(
      exercise.session,
      action,
      timestamp,
    ),
  };
}

export function pauseTypingExercise(
  exercise: TypingExerciseController,
  timestamp: number,
): TypingExerciseController {
  return {
    ...exercise,
    clock: pauseSessionClock(exercise.clock, timestamp),
  };
}

export function resumeTypingExercise(
  exercise: TypingExerciseController,
  timestamp: number,
): TypingExerciseController {
  return {
    ...exercise,
    clock: resumeSessionClock(exercise.clock, timestamp),
  };
}