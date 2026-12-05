export interface TypingSpeed {
  grossWpm: number;
  charactersPerMinute: number;
}

export function calculateTypingSpeed(
  typedText: string,
  elapsedMs: number,
): TypingSpeed {
  if (elapsedMs <= 0) {
    return {
      grossWpm: 0,
      charactersPerMinute: 0,
    };
  }

  const characterCount = Array.from(typedText).length;
  const elapsedMinutes = elapsedMs / 60_000;

  const charactersPerMinute = characterCount / elapsedMinutes;

  const grossWpm = charactersPerMinute / 5;

  return {
    grossWpm,
    charactersPerMinute,
  };
}