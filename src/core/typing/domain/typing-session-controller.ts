import {
  completeTypingSession,
  createTypingSession,
  updateTypedText,
  type TypingSession,
} from "./typing-session";

import {
  createTypingInputState,
  processTypingInput,
  type TypingInputAction,
  type TypingInputState,
} from "./input-engine";

export interface TypingSessionController {
  session: TypingSession;
  input: TypingInputState;
}

export function createTypingSessionController(
  targetText: string,
  startedAt: number,
): TypingSessionController {
  return {
    session: createTypingSession(targetText, startedAt),
    input: createTypingInputState(targetText),
  };
}

export function processSessionAction(
  controller: TypingSessionController,
  action: TypingInputAction,
  timestamp: number,
): TypingSessionController {
  if (controller.session.status === "completed") {
    return controller;
  }

  const input = processTypingInput(controller.input, action);

  if (input === controller.input) {
    return controller;
  }

  let session = updateTypedText(
    controller.session,
    input.typedText,
  );

  if (input.status === "completed") {
    session = completeTypingSession(session, timestamp);
  }

  return {
    session,
    input,
  };
}