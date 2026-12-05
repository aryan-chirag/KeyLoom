import { describe, expect, it } from "vitest";
import {
  completeTypingSession,
  createTypingSession,
  updateTypedText,
} from "../domain/typing-session";

describe("createTypingSession", () => {
  it("creates a new session", () => {
    const session = createTypingSession("hello", 1000);

    expect(session).toEqual({
      targetText: "hello",
      typedText: "",
      startedAt: 1000,
      endedAt: null,
      status: "in-progress",
    });
  });

  it("rejects empty target text", () => {
    expect(() => createTypingSession("", 1000)).toThrow(
      "Target text cannot be empty.",
    );
  });
});

describe("updateTypedText", () => {
  it("updates the typed text", () => {
    const session = createTypingSession("hello", 1000);
    const updated = updateTypedText(session, "hel");

    expect(updated.typedText).toBe("hel");
    expect(session.typedText).toBe("");
  });

  it("rejects updates to completed sessions", () => {
    const session = createTypingSession("hello", 1000);
    const completed = completeTypingSession(session, 2000);

    expect(() => updateTypedText(completed, "hello")).toThrow(
      "Cannot update a completed session.",
    );
  });
});

describe("completeTypingSession", () => {
  it("completes an active session", () => {
    const session = createTypingSession("hello", 1000);
    const completed = completeTypingSession(session, 2000);

    expect(completed.status).toBe("completed");
    expect(completed.endedAt).toBe(2000);
  });

  it("rejects an end time before the start time", () => {
    const session = createTypingSession("hello", 1000);

    expect(() => completeTypingSession(session, 500)).toThrow(
      "End time cannot be before start time.",
    );
  });

  it("rejects completing an already completed session", () => {
    const session = createTypingSession("hello", 1000);
    const completed = completeTypingSession(session, 2000);

    expect(() => completeTypingSession(completed, 3000)).toThrow(
      "Session is already completed.",
    );
  });
});