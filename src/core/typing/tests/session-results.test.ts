import { describe, expect, it } from "vitest";
import {
  completeTypingSession,
  createTypingSession,
  updateTypedText,
} from "../domain/typing-session";
import { calculateSessionResults } from "../metrics/session-results";

describe("calculateSessionResults", () => {
  it("calculates results for a completed session", () => {
    const session = createTypingSession("hello", 1000);
    const updated = updateTypedText(session, "hello");
    const completed = completeTypingSession(updated, 61_000);

    const results = calculateSessionResults(completed);

    expect(results.accuracy).toBe(100);
    expect(results.grossWpm).toBe(1);
    expect(results.charactersPerMinute).toBe(5);
    expect(results.elapsedMs).toBe(60_000);
    expect(results.errors.totalErrors).toBe(0);
  });

  it("includes errors in the results", () => {
    const session = createTypingSession("hello", 1000);
    const updated = updateTypedText(session, "healo");
    const completed = completeTypingSession(updated, 61_000);

    const results = calculateSessionResults(completed);

    expect(results.accuracy).toBe(80);
    expect(results.errors.substitutions).toBe(1);
    expect(results.errors.totalErrors).toBe(1);
  });

  it("rejects an unfinished session", () => {
    const session = createTypingSession("hello", 1000);

    expect(() => calculateSessionResults(session)).toThrow(
      "Session must be completed before calculating results.",
    );
  });

  it("handles a zero-duration session", () => {
    const session = createTypingSession("hello", 1000);
    const updated = updateTypedText(session, "hello");
    const completed = completeTypingSession(updated, 1000);

    const results = calculateSessionResults(completed);

    expect(results.elapsedMs).toBe(0);
    expect(results.grossWpm).toBe(0);
    expect(results.charactersPerMinute).toBe(0);
  });
});