interface TypingStatsProps {
  grossWpm: number;
  accuracy: number;
  progressPercentage: number;
  elapsedMs: number;
}

function formatTime(milliseconds: number): string {
  const totalSeconds = Math.floor(milliseconds / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

export function TypingStats({
  grossWpm,
  accuracy,
  progressPercentage,
  elapsedMs,
}: TypingStatsProps) {
  const stats = [
    {
      label: "WPM",
      value: Math.round(grossWpm).toString(),
    },
    {
      label: "Accuracy",
      value: `${accuracy.toFixed(1)}%`,
    },
    {
      label: "Progress",
      value: `${progressPercentage.toFixed(1)}%`,
    },
    {
      label: "Time",
      value: formatTime(elapsedMs),
    },
  ];

  return (
    <section
      className="typing-stats"
      aria-label="Typing statistics"
    >
      {stats.map((stat) => (
        <div className="typing-stat" key={stat.label}>
          <span className="typing-stat__label">{stat.label}</span>
          <span className="typing-stat__value">{stat.value}</span>
        </div>
      ))}
    </section>
  );
}