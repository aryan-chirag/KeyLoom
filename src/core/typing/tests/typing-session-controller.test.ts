import { describe, expect, it } from "vitest";

import {
  createTypingSessionController,
  processSessionAction,
} from "../domain/typing-session-controller";

describe("createTypingSessionController", () => {
  it("creates a session and input state together", () => {
    const controller = createTypingSessionController("cat", 1000);

    expect(controller.session.targetText).toBe("cat");
    expect(controller.session.status).toBe("in-progress");
    expect(controller.input.targetText).toBe("cat");
    expect(controller.input.typedText).toBe("");
  });
});

describe("processSessionAction", () => {
  it("updates the session when text is entered", () => {
    const controller = createTypingSessionController("hello", 1000);

    const updated = processSessionAction(
      controller,
      { type: "insert", text: "hel" },
      2000,
    );

    expect(updated.session.typedText).toBe("hel");
    expect(updated.input.typedText).toBe("hel");
  });

  it("keeps the session and input text synchronized after backspace", () => {
    let controller = createTypingSessionController("hello", 1000);

    controller = processSessionAction(
      controller,
      { type: "insert", text: "hel" },
      2000,
    );

    controller = processSessionAction(
      controller,
      { type: "backspace" },
      3000,
    );

    expect(controller.session.typedText).toBe("he");
    expect(controller.input.typedText).toBe("he");
  });

  it("completes the session when the target is typed correctly", () => {
    const controller = createTypingSessionController("cat", 1000);

    const completed = processSessionAction(
      controller,
      { type: "insert", text: "cat" },
      5000,
    );

    expect(completed.session.status).toBe("completed");
    expect(completed.session.endedAt).toBe(5000);
    expect(completed.input.status).toBe("completed");
  });

  it("does not modify a completed session", () => {
    const controller = createTypingSessionController("cat", 1000);

    const completed = processSessionAction(
      controller,
      { type: "insert", text: "cat" },
      5000,
    );

    const updated = processSessionAction(
      completed,
      { type: "insert", text: "x" },
      6000,
    );

    expect(updated).toBe(completed);
  });

  it("preserves correction history", () => {
    let controller = createTypingSessionController("cat", 1000);

    controller = processSessionAction(
      controller,
      { type: "insert", text: "car" },
      2000,
    );

    controller = processSessionAction(
      controller,
      { type: "backspace" },
      3000,
    );

    controller = processSessionAction(
      controller,
      { type: "insert", text: "t" },
      4000,
    );

    expect(controller.session.typedText).toBe("cat");
    expect(controller.input.incorrectKeystrokes).toBe(1);
    expect(controller.input.correctedErrors).toBe(1);
    expect(controller.session.status).toBe("completed");
  });
});