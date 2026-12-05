import type { TypingSession } from "../domain/typing-session";
import { calculateAccuracy } from "./accuracy";
import { calculateTypingErrors } from "./errors";
import { calculateTypingSpeed } from "./speed";

export interface TypingSessionResults {
  accuracy: number;
  grossWpm: number;
  charactersPerMinute: number;
  elapsedMs: number;
  errors: {
    substitutions: number;
    insertions: number;
    deletions: number;
    totalErrors: number;
  };
}

export function calculateSessionResults(
  session: TypingSession,
): TypingSessionResults {
  if (session.status !== "completed" || session.endedAt === null) {
    throw new Error("Session must be completed before calculating results.");
  }

  const elapsedMs = session.endedAt - session.startedAt;

  if (elapsedMs < 0) {
    throw new Error("Session end time cannot precede start time.");
  }

  const speed = calculateTypingSpeed(session.typedText, elapsedMs);

  return {
    accuracy: calculateAccuracy(session.targetText, session.typedText),
    grossWpm: speed.grossWpm,
    charactersPerMinute: speed.charactersPerMinute,
    elapsedMs,
    errors: calculateTypingErrors(session.targetText, session.typedText),
  };
}