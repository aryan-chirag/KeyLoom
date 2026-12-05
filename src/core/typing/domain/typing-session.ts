export type TypingSessionStatus = "in-progress" | "completed";

export interface TypingSession {
  targetText: string;
  typedText: string;
  startedAt: number;
  endedAt: number | null;
  status: TypingSessionStatus;
}

export function createTypingSession(
  targetText: string,
  startedAt: number,
): TypingSession {
  if (targetText.length === 0) {
    throw new Error("Target text cannot be empty.");
  }

  return {
    targetText,
    typedText: "",
    startedAt,
    endedAt: null,
    status: "in-progress",
  };
}

export function updateTypedText(
  session: TypingSession,
  typedText: string,
): TypingSession {
  if (session.status === "completed") {
    throw new Error("Cannot update a completed session.");
  }

  return {
    ...session,
    typedText,
  };
}

export function completeTypingSession(
  session: TypingSession,
  endedAt: number,
): TypingSession {
  if (session.status === "completed") {
    throw new Error("Session is already completed.");
  }

  if (endedAt < session.startedAt) {
    throw new Error("End time cannot be before start time.");
  }

  return {
    ...session,
    endedAt,
    status: "completed",
  };
}