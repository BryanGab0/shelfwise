import type { Book } from "@/types";
import { ratingSteps } from "@/lib/books";

/**
 * Rating histogram in half-star steps for a mock book, which only has an
 * average and a count. Spreads `ratingsCount` around the average on a bell
 * curve, and the seed stores the result in `BookStats.histogram`.
 */
export function mockRatingDistribution(book: Book) {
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
