export function calculateAccuracy(
  target: string,
  typed: string,
): number {
  const targetChars = Array.from(target);
  const typedChars = Array.from(typed);

  const maxLength = Math.max(targetChars.length, typedChars.length);

  if (maxLength === 0) {
    return 100;
  }

  const previousRow = Array.from(
    { length: typedChars.length + 1 },
    (_, index) => index,
  );

  for (let i = 1; i <= targetChars.length; i++) {
    const currentRow = [i];

    for (let j = 1; j <= typedChars.length; j++) {
      const substitutionCost =
        targetChars[i - 1] === typedChars[j - 1] ? 0 : 1;

      currentRow[j] = Math.min(
        currentRow[j - 1] + 1,
        previousRow[j] + 1,
        previousRow[j - 1] + substitutionCost,
      );
    }

    for (let j = 0; j <= typedChars.length; j++) {
      previousRow[j] = currentRow[j];
    }
  }

  const editDistance = previousRow[typedChars.length];

  return ((maxLength - editDistance) / maxLength) * 100;
}