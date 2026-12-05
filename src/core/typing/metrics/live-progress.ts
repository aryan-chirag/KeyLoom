import type { TypingInputState } from "../domain/input-engine";
import { calculateTypingSpeed } from "./speed";

export interface LiveProgress {
  progressPercentage: number;
  correctKeystrokes: number;
  incorrectKeystrokes: number;
  totalKeystrokes: number;
  accuracy: number;
  grossWpm: number;
  charactersPerMinute: number;
}

export function calculateLiveProgress(
  input: TypingInputState,
  elapsedMs: number,
): LiveProgress {
  const targetLength = Array.from(input.targetText).length;
  const typedLength = Array.from(input.typedText).length;

  const totalKeystrokes =
    input.correctKeystrokes + input.incorrectKeystrokes;

  const accuracy =
    totalKeystrokes === 0
      ? 100
      : (input.correctKeystrokes / totalKeystrokes) * 100;

  const speed = calculateTypingSpeed(input.typedText, elapsedMs);

  const progressPercentage =
    targetLength === 0
      ? 0
      : Math.min((typedLength / targetLength) * 100, 100);

  return {
    progressPercentage,
    correctKeystrokes: input.correctKeystrokes,
    incorrectKeystrokes: input.incorrectKeystrokes,
    totalKeystrokes,
    accuracy,
    grossWpm: speed.grossWpm,
    charactersPerMinute: speed.charactersPerMinute,
  };
}