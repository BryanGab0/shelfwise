import { genres, moods, type Book, type Genre, type Mood } from "@/types";
import { books } from "@data/books";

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

const mockCatalogAverage = catalogAverageOf(books);

export function bayesianRating(
  book: Book,
  catalogAverage = mockCatalogAverage,
) {
  const v = book.ratingsCount;
  const m = BAYESIAN_MIN_RATINGS;
  return (v / (v + m)) * book.averageRating + (m / (v + m)) * catalogAverage;
}

export function getTrendingBooks(limit = 10) {
  return [...books]
    .sort((a, b) => b.weeklyActivity - a.weeklyActivity)
    .slice(0, limit);
}

export function getTopRatedBooks(limit = 10) {
  return sortByRating(books).slice(0, limit);
}

/** Books ordered by their Bayesian-weighted rating, best first. */
export function sortByRating(
  list: Book[],
  catalogAverage = mockCatalogAverage,
) {
  return [...list].sort(
    (a, b) =>
      bayesianRating(b, catalogAverage) - bayesianRating(a, catalogAverage),
  );
}

export function getBooksByMood(mood: Mood) {
  return books.filter((b) => b.moods.includes(mood));
}

export function getBooksByGenre(genre: Genre) {
  return books.filter((b) => b.categories.includes(genre));
}

export function getMoodCounts() {
  return Object.fromEntries(
    moods.map((mood) => [mood, getBooksByMood(mood).length]),
  ) as Partial<Record<Mood, number>>;
}

export function getGenresWithBooks() {
  return genres
    .map((genre) => ({ genre, books: getBooksByGenre(genre) }))
    .filter((g) => g.books.length > 0);
}

export function getBookBySlug(slug: string) {
  return books.find((b) => b.slug === slug);
}

export const ratingSteps = [0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5] as const;

/**
 * Mock rating histogram in half-star steps. Spreads `ratingsCount` around the
 * book's average on a bell curve; real counts will come from the database.
 */
export function getRatingDistribution(book: Book) {
  const spread = 0.8;
  const weights = ratingSteps.map((step) =>
    Math.exp(-((step - book.averageRating) ** 2) / (2 * spread ** 2)),
  );
  const total = weights.reduce((sum, w) => sum + w, 0);
  const exact = weights.map((w) => (w / total) * book.ratingsCount);
  const counts = exact.map(Math.floor);

  // Hand out the rounding remainder to the largest fractions so the counts
  // add up to `ratingsCount`.
  let remainder = book.ratingsCount - counts.reduce((sum, c) => sum + c, 0);
  [...exact.keys()]
    .sort((a, b) => (exact[b] % 1) - (exact[a] % 1))
    .forEach((i) => {
      if (remainder-- > 0) counts[i]++;
    });

  return ratingSteps.map((rating, i) => ({ rating, count: counts[i] }));
}

export function getSimilarBooks(book: Book, limit = 8) {
  return rankSimilarBooks(book, books, mockCatalogAverage, limit);
}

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
