import type { CharacterStatus } from "../../../core/typing/metrics/character-status";

interface TypingPassageProps {
  targetText: string;
  characters: CharacterStatus[];
}

export function TypingPassage({
  targetText,
  characters,
}: TypingPassageProps) {
  const targetCharacters = Array.from(targetText);

  return (
    <div
      className="typing-passage"
      aria-label="Typing passage"
    >
      {targetCharacters.map((character, index) => (
        <span
          key={index}
          className={`typing-character typing-character--${characters[index] ?? "pending"}`}
          aria-label={`${character === " " ? "space" : character}: ${characters[index] ?? "pending"}`}
        >
          {character === " " ? "\u00A0" : character}
        </span>
      ))}
    </div>
  );
}