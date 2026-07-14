export type RatingViewport = "desktop" | "mobile";

const MIN_RATING = 9.5;
const MAX_RATING = 10;
const RATING_STEP = 0.1;

/**
 * Score out of 10 from display position (1-based).
 * #1 → 10.0, #2 → 9.9, … down to 9.5 (then clamped).
 * Pass the order for each viewport when desktop/mobile lists differ.
 */
export function calculateRating(order: number, _viewport: RatingViewport = "desktop"): number {
  if (order < 1) return MIN_RATING;
  const rating = MAX_RATING - (order - 1) * RATING_STEP;
  return Math.max(MIN_RATING, Math.round(rating * 10) / 10);
}

/**
 * Star count (out of 5) from display position (1-based).
 */
export function calculateStars(order: number): number {
  if (order <= 3) return 5;
  if (order <= 7) return 4.5;
  return 4;
}

export function formatScore(rating: number): string {
  return rating.toFixed(1);
}

/** Rank badge label from list position */
export function getRankBadgeLabel(rank: number): string | null {
  if (rank === 1) return "Escolha #1";
  return null;
}

export function getRankLabel(rank: number): string {
  return `#${rank}`;
}

export interface RankedDisplay {
  rank: number;
  desktopScore: number;
  mobileScore: number;
  stars: number;
}

/** Build all display metrics for a single list position */
export function getRankedDisplay(
  rank: number,
  mobileRank: number = rank,
): RankedDisplay {
  return {
    rank,
    desktopScore: calculateRating(rank, "desktop"),
    mobileScore: calculateRating(mobileRank, "mobile"),
    stars: calculateStars(rank),
  };
}
