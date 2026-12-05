import { describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { TypingWorkspace } from "../components/typing-workspace";
import type { TypingExerciseViewModel } from "../../../core/typing/metrics/typing-exercise-view-model";

const viewModel: TypingExerciseViewModel = {
  characters: ["current", "pending", "pending"],
  progressPercentage: 0,
  accuracy: 100,
  grossWpm: 0,
  charactersPerMinute: 0,
  elapsedMs: 0,
  isPaused: false,
  isCompleted: false,
  correctKeystrokes: 0,
  incorrectKeystrokes: 0,
};

function renderWorkspace(
  overrides: Partial<TypingExerciseViewModel> = {},
) {
  return renderToStaticMarkup(
    <TypingWorkspace
      targetText="cat"
      typedText=""
      viewModel={{ ...viewModel, ...overrides }}
      onKeyDown={vi.fn()}
      onPause={vi.fn()}
      onResume={vi.fn()}
      onExit={vi.fn()}
    />,
  );
}

describe("TypingWorkspace", () => {
  it("renders the practice heading", () => {
    const html = renderWorkspace();

    expect(html).toContain("Find your rhythm.");
    expect(html).toContain("PRACTICE STUDIO");
  });

  it("renders the typing passage and statistics", () => {
    const html = renderWorkspace();

    expect(html).toContain("Typing passage");
    expect(html).toContain("WPM");
    expect(html).toContain("Accuracy");
    expect(html).toContain("Progress");
    expect(html).toContain("Time");
  });

  it("renders the typing input", () => {
    const html = renderWorkspace();

    expect(html).toContain('aria-label="Typing input"');
  });

  it("shows the pause control during an active session", () => {
    const html = renderWorkspace();

    expect(html).toContain(">Pause</button>");
  });

  it("shows the resume control during a paused session", () => {
    const html = renderWorkspace({
      isPaused: true,
    });

    expect(html).toContain(">Resume</button>");
    expect(html).toContain("Your session is paused.");
  });

  it("shows completion status when the exercise is completed", () => {
    const html = renderWorkspace({
      isCompleted: true,
    });

    expect(html).toContain("Exercise completed.");
    expect(html).toContain("disabled");
  });
});