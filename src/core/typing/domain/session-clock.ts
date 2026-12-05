export interface SessionClock {
  startedAt: number;
  pausedAt: number | null;
  accumulatedPauseMs: number;
}

export function createSessionClock(startedAt: number): SessionClock {
  return {
    startedAt,
    pausedAt: null,
    accumulatedPauseMs: 0,
  };
}

export function pauseSessionClock(
  clock: SessionClock,
  timestamp: number,
): SessionClock {
  if (clock.pausedAt !== null || timestamp < clock.startedAt) {
    return clock;
  }

  return {
    ...clock,
    pausedAt: timestamp,
  };
}

export function resumeSessionClock(
  clock: SessionClock,
  timestamp: number,
): SessionClock {
  if (clock.pausedAt === null || timestamp < clock.pausedAt) {
    return clock;
  }

  return {
    ...clock,
    pausedAt: null,
    accumulatedPauseMs:
      clock.accumulatedPauseMs + (timestamp - clock.pausedAt),
  };
}

export function getElapsedSessionTime(
  clock: SessionClock,
  currentTime: number,
): number {
  const effectiveEndTime = clock.pausedAt ?? currentTime;

  if (effectiveEndTime < clock.startedAt) {
    return 0;
  }

  return Math.max(
    0,
    effectiveEndTime -
      clock.startedAt -
      clock.accumulatedPauseMs,
  );
}