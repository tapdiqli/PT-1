interface ScoreDisplayProps {
  desktopScore: number;
  mobileScore: number;
  className?: string;
  valueClassName?: string;
  suffixClassName?: string;
}

/** Shows viewport-specific /10 score (desktop vs mobile order may differ). */
export function ScoreDisplay({
  desktopScore,
  mobileScore,
  className = "",
  valueClassName = "font-display text-3xl font-bold text-white",
  suffixClassName = "text-base font-medium text-white/35",
}: ScoreDisplayProps) {
  const same = desktopScore === mobileScore;

  if (same) {
    return (
      <p className={className}>
        <span className={valueClassName}>{desktopScore.toFixed(1)}</span>
        <span className={suffixClassName}>/10</span>
      </p>
    );
  }

  return (
    <>
      <p className={`md:hidden ${className}`}>
        <span className={valueClassName}>{mobileScore.toFixed(1)}</span>
        <span className={suffixClassName}>/10</span>
      </p>
      <p className={`hidden md:block ${className}`}>
        <span className={valueClassName}>{desktopScore.toFixed(1)}</span>
        <span className={suffixClassName}>/10</span>
      </p>
    </>
  );
}
