import type { TypingExerciseController } from "../domain/typing-exercise-controller";

import { getCharacterStatuses } from "./character-status";
import { calculateLiveProgress } from "./live-progress";
import { getElapsedSessionTime } from "../domain/session-clock";

export interface TypingExerciseViewModel {
  characters: ReturnType<typeof getCharacterStatuses>;
  progressPercentage: number;
  accuracy: number;
  grossWpm: number;
  charactersPerMinute: number;
  elapsedMs: number;
  isPaused: boolean;
  isCompleted: boolean;
  correctKeystrokes: number;
  incorrectKeystrokes: number;
}

export function createTypingExerciseViewModel(
  exercise: TypingExerciseController,
  currentTime: number,
): TypingExerciseViewModel {
  const { session, clock } = exercise;

  const elapsedMs = getElapsedSessionTime(clock, currentTime);

  const progress = calculateLiveProgress(
    session.input,
    elapsedMs,
  );

  return {
    characters: getCharacterStatuses(
      session.session.targetText,
      session.session.typedText,
    ),
    progressPercentage: progress.progressPercentage,
    accuracy: progress.accuracy,
    grossWpm: progress.grossWpm,
    charactersPerMinute: progress.charactersPerMinute,
    elapsedMs,
    isPaused: clock.pausedAt !== null,
    isCompleted: session.input.status === "completed",
    correctKeystrokes: progress.correctKeystrokes,
    incorrectKeystrokes: progress.incorrectKeystrokes,
  };
}