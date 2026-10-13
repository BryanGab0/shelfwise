import { type Book } from "@/types";

// Pure rating and catalog logic shared by the query layer
// (src/server/queries) and the seed.

// Number of ratings a book needs before its own average outweighs the
// catalog average in the Bayesian score.
const BAYESIAN_MIN_RATINGS = 500;

/** Average rating of the whole catalog, each book weighted by its ratings. */
export function catalogAverageOf(list: Book[]) {
  const count = list.reduce((sum, b) => sum + b.ratingsCount, 0);
  if (count === 0) return 0;
  return (
    list.reduce((sum, b) => sum + b.averageRating * b.ratingsCount, 0) / count
  );
}

/** Rating pulled toward the catalog average until a book has many ratings. */
export function bayesianRating(book: Book, catalogAverage: number) {
  const v = book.ratingsCount;
  const m = BAYESIAN_MIN_RATINGS;
  return (v / (v + m)) * book.averageRating + (m / (v + m)) * catalogAverage;
}

/** Books ordered by their Bayesian-weighted rating, best first. */
export function sortByRating(list: Book[], catalogAverage: number) {
  return [...list].sort(
    (a, b) =>
      bayesianRating(b, catalogAverage) - bayesianRating(a, catalogAverage),
  );
}

export const ratingSteps = [0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5] as const;

/** Books sharing genres (weighted higher) and moods with the given book. */
export function rankSimilarBooks(
  book: Book,
  candidates: Book[],
  catalogAverage: number,
  limit: number,
) {
  const score = (other: Book) =>
    other.categories.filter((c) => book.categories.includes(c)).length * 2 +
    other.moods.filter((m) => book.moods.includes(m)).length;

  return candidates
    .filter((b) => b.id !== book.id && score(b) > 0)
    .sort(
      (a, b) =>
        score(b) - score(a) ||
        bayesianRating(b, catalogAverage) - bayesianRating(a, catalogAverage),
    )
    .slice(0, limit);
}

/**
 * Color for the light behind a featured cover: the cover background, or the
 * accent when the background is close to gray (black, white, beige), since a
 * gray glow reads as a smudge.
 */
export function coverGlowColor(book: Book) {
  const spread = (hex: string) => {
    const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
    return Math.max(r, g, b) - Math.min(r, g, b);
  };
  const { background, accent } = book.cover;
  return spread(background) >= 48 ? background : accent;
}
