import { describe, expect, it } from "vitest";
import {
  createSessionClock,
  getElapsedSessionTime,
  pauseSessionClock,
  resumeSessionClock,
} from "../domain/session-clock";

describe("session clock", () => {
  it("creates a clock", () => {
    expect(createSessionClock(1000)).toEqual({
      startedAt: 1000,
      pausedAt: null,
      accumulatedPauseMs: 0,
    });
  });

  it("calculates elapsed time", () => {
    const clock = createSessionClock(1000);

    expect(getElapsedSessionTime(clock, 6000)).toBe(5000);
  });

  it("pauses the clock", () => {
    const clock = createSessionClock(1000);
    const paused = pauseSessionClock(clock, 4000);

    expect(getElapsedSessionTime(paused, 9000)).toBe(3000);
  });

  it("excludes paused time after resuming", () => {
    let clock = createSessionClock(1000);

    clock = pauseSessionClock(clock, 4000);
    clock = resumeSessionClock(clock, 7000);

    expect(getElapsedSessionTime(clock, 9000)).toBe(5000);
  });

  it("does not pause an already paused clock", () => {
    let clock = createSessionClock(1000);

    clock = pauseSessionClock(clock, 4000);
    const unchanged = pauseSessionClock(clock, 5000);

    expect(unchanged).toEqual(clock);
  });

  it("does not resume a clock that is not paused", () => {
    const clock = createSessionClock(1000);

    expect(resumeSessionClock(clock, 5000)).toEqual(clock);
  });

  it("does not accept a pause before the session starts", () => {
    const clock = createSessionClock(1000);

    expect(pauseSessionClock(clock, 500)).toEqual(clock);
  });

  it("does not resume before the pause timestamp", () => {
    let clock = createSessionClock(1000);

    clock = pauseSessionClock(clock, 4000);

    expect(resumeSessionClock(clock, 3000)).toEqual(clock);
  });

  it("returns zero when current time precedes the start", () => {
    const clock = createSessionClock(1000);

    expect(getElapsedSessionTime(clock, 500)).toBe(0);
  });
});