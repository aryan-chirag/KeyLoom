export type CharacterStatus =
  | "correct"
  | "incorrect"
  | "current"
  | "pending"
  | "extra";

export function getCharacterStatuses(
  targetText: string,
  typedText: string,
): CharacterStatus[] {
  const targetCharacters = Array.from(targetText);
  const typedCharacters = Array.from(typedText);

  const statuses: CharacterStatus[] = [];

  for (
    let index = 0;
    index < Math.max(targetCharacters.length, typedCharacters.length);
    index += 1
  ) {
    if (index >= targetCharacters.length) {
      statuses.push("extra");
    } else if (index >= typedCharacters.length) {
      statuses.push(
        index === typedCharacters.length ? "current" : "pending",
      );
    } else if (targetCharacters[index] === typedCharacters[index]) {
      statuses.push("correct");
    } else {
      statuses.push("incorrect");
    }
  }

  return statuses;
}