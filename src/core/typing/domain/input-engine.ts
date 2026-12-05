export type TypingInputAction =
  | {
      type: "insert";
      text: string;
    }
  | {
      type: "backspace";
    };

export interface TypingInputState {
  targetText: string;
  typedText: string;
  characterAccuracy: boolean[];
  correctKeystrokes: number;
  incorrectKeystrokes: number;
  backspaces: number;
  correctedErrors: number;
  status: "in-progress" | "completed";
}

export function createTypingInputState(
  targetText: string,
): TypingInputState {
  if (targetText.length === 0) {
    throw new Error("Target text cannot be empty.");
  }

  return {
    targetText,
    typedText: "",
    characterAccuracy: [],
    correctKeystrokes: 0,
    incorrectKeystrokes: 0,
    backspaces: 0,
    correctedErrors: 0,
    status: "in-progress",
  };
}

export function processTypingInput(
  state: TypingInputState,
  action: TypingInputAction,
): TypingInputState {
  if (state.status === "completed") {
    return state;
  }

  if (action.type === "backspace") {
    if (state.typedText.length === 0) {
      return state;
    }

    const removedCharacterWasIncorrect =
      state.characterAccuracy[state.characterAccuracy.length - 1] === false;

    const typedText = Array.from(state.typedText).slice(0, -1).join("");

    return {
      ...state,
      typedText,
      characterAccuracy: state.characterAccuracy.slice(0, -1),
      backspaces: state.backspaces + 1,
      correctedErrors:
        state.correctedErrors + (removedCharacterWasIncorrect ? 1 : 0),
      status: "in-progress",
    };
  }

  let nextState = state;

  for (const character of Array.from(action.text)) {
    if (nextState.status === "completed") {
      break;
    }

    const position = Array.from(nextState.typedText).length;

    const isCorrect =
      Array.from(nextState.targetText)[position] === character;

    const typedText = nextState.typedText + character;

    nextState = {
      ...nextState,
      typedText,
      characterAccuracy: [
        ...nextState.characterAccuracy,
        isCorrect,
      ],
      correctKeystrokes:
        nextState.correctKeystrokes + (isCorrect ? 1 : 0),
      incorrectKeystrokes:
        nextState.incorrectKeystrokes + (isCorrect ? 0 : 1),
      status:
        typedText === nextState.targetText
          ? "completed"
          : "in-progress",
    };
  }

  return nextState;
}