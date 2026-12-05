import type { TypingInputAction } from "./input-engine";

export interface KeyboardInput {
  key: string;
  ctrlKey?: boolean;
  altKey?: boolean;
  metaKey?: boolean;
  isComposing?: boolean;
}

export function normalizeKeyboardInput(
  input: KeyboardInput,
): TypingInputAction | null {
  if (
    input.isComposing ||
    input.ctrlKey ||
    input.altKey ||
    input.metaKey
  ) {
    return null;
  }

  if (input.key === "Backspace") {
    return { type: "backspace" };
  }

  if (Array.from(input.key).length === 1) {
    return {
      type: "insert",
      text: input.key,
    };
  }

  return null;
}