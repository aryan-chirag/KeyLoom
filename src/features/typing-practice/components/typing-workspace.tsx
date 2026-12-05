import type { KeyboardEventHandler } from "react";
import type { TypingExerciseViewModel } from "../../../core/typing/metrics/typing-exercise-view-model";
import { TypingPassage } from "./typing-passage";
import { TypingStats } from "./typing-stats";

import "../styles/typing-workspace.css";
interface TypingWorkspaceProps {
  targetText: string;
  typedText: string;
  viewModel: TypingExerciseViewModel;
  onKeyDown: KeyboardEventHandler<HTMLTextAreaElement>;
  onPause: () => void;
  onResume: () => void;
  onExit: () => void;
}

export function TypingWorkspace({
  targetText,
  typedText,
  viewModel,
  onKeyDown,
  onPause,
  onResume,
  onExit,
}: TypingWorkspaceProps) {
  return (
    <main className="typing-workspace">
      <header className="typing-workspace__header">
        <a className="brand" href="/">
          keyloom<span>.</span>
        </a>

        <button
          className="typing-workspace__exit"
          type="button"
          onClick={onExit}
        >
          Exit practice
        </button>
      </header>

      <section className="typing-workspace__content">
        <div className="typing-workspace__heading">
          <span className="eyebrow">PRACTICE STUDIO</span>
          <h1>Find your rhythm.</h1>
          <p>Focus on accuracy. Speed will follow.</p>
        </div>

        <TypingStats
          grossWpm={viewModel.grossWpm}
          accuracy={viewModel.accuracy}
          progressPercentage={viewModel.progressPercentage}
          elapsedMs={viewModel.elapsedMs}
        />

        <section
          className="typing-workspace__exercise"
          aria-label="Typing exercise"
        >
          <TypingPassage
            targetText={targetText}
            characters={viewModel.characters}
          />

          <textarea
            className="typing-workspace__input"
            aria-label="Typing input"
            value={typedText}
            onChange={() => undefined}
            onKeyDown={onKeyDown}
            readOnly={viewModel.isPaused || viewModel.isCompleted}
            spellCheck={false}
            autoCapitalize="off"
            autoComplete="off"
            autoCorrect="off"
          />

          <p className="typing-workspace__hint">
            {viewModel.isCompleted
              ? "Exercise completed."
              : viewModel.isPaused
                ? "Your session is paused."
                : "Type the passage above. Use Backspace to correct mistakes."}
          </p>
        </section>

        <div className="typing-workspace__controls">
          {viewModel.isPaused ? (
            <button type="button" onClick={onResume}>
              Resume
            </button>
          ) : (
            <button
              type="button"
              onClick={onPause}
              disabled={viewModel.isCompleted}
            >
              Pause
            </button>
          )}
        </div>
      </section>
    </main>
  );
}