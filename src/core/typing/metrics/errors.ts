export interface TypingErrors {
  substitutions: number;
  insertions: number;
  deletions: number;
  totalErrors: number;
}

export function calculateTypingErrors(
  target: string,
  typed: string,
): TypingErrors {
  const targetChars = Array.from(target);
  const typedChars = Array.from(typed);

  const rows = targetChars.length + 1;
  const columns = typedChars.length + 1;

  const dp: number[][] = Array.from(
    { length: rows },
    () => Array<number>(columns).fill(0),
  );

  for (let i = 0; i < rows; i++) {
    dp[i][0] = i;
  }

  for (let j = 0; j < columns; j++) {
    dp[0][j] = j;
  }

  for (let i = 1; i < rows; i++) {
    for (let j = 1; j < columns; j++) {
      const cost =
        targetChars[i - 1] === typedChars[j - 1] ? 0 : 1;

      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + cost,
      );
    }
  }

  let substitutions = 0;
  let insertions = 0;
  let deletions = 0;

  let i = targetChars.length;
  let j = typedChars.length;

  while (i > 0 || j > 0) {
    if (
      i > 0 &&
      j > 0 &&
      targetChars[i - 1] === typedChars[j - 1]
    ) {
      i--;
      j--;
      continue;
    }

    if (
      i > 0 &&
      j > 0 &&
      dp[i][j] === dp[i - 1][j - 1] + 1
    ) {
      substitutions++;
      i--;
      j--;
      continue;
    }

    if (i > 0 && dp[i][j] === dp[i - 1][j] + 1) {
      deletions++;
      i--;
      continue;
    }

    insertions++;
    j--;
  }

  return {
    substitutions,
    insertions,
    deletions,
    totalErrors: substitutions + insertions + deletions,
  };
}