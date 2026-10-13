import { describe, expect, it } from "vitest";
import { books } from "@data/books";
import { type Book } from "@/types";
import {
  bayesianRating,
  catalogAverageOf,
  rankSimilarBooks,
  sortByRating,
} from "@/lib/books";

const sample = books[0];
const withRatings = (averageRating: number, ratingsCount: number): Book => ({
  ...sample,
  averageRating,
  ratingsCount,
});
const catalogAverage = catalogAverageOf(books);

describe("catalogAverageOf", () => {
  it("weighs each book by its ratings", () => {
    expect(
      catalogAverageOf([withRatings(4, 100), withRatings(2, 300)]),
    ).toBeCloseTo(2.5);
  });

  it("is zero for a catalog without ratings", () => {
    expect(catalogAverageOf([])).toBe(0);
    expect(catalogAverageOf([withRatings(0, 0)])).toBe(0);
  });
});

describe("bayesianRating", () => {
  it("is the catalog average when a book has no ratings", () => {
    const averages = books.map((b) => b.averageRating);
    expect(catalogAverage).toBeGreaterThanOrEqual(Math.min(...averages));
    expect(catalogAverage).toBeLessThanOrEqual(Math.max(...averages));
    expect(bayesianRating(withRatings(1, 0), catalogAverage)).toBeCloseTo(
      catalogAverage,
    );
  });

  it("approaches the book's own average as ratings grow", () => {
    expect(
      bayesianRating(withRatings(4.9, 10_000_000), catalogAverage),
    ).toBeCloseTo(4.9, 2);
  });

  it("weighs the book and the catalog equally at 500 ratings", () => {
    expect(bayesianRating(withRatings(5, 500), catalogAverage)).toBeCloseTo(
      (5 + catalogAverage) / 2,
    );
  });

  it("ranks a well-rated book with many ratings above a perfect one with few", () => {
    const popular = withRatings(4.6, 50_000);
    const obscure = withRatings(5, 3);
    expect(bayesianRating(popular, catalogAverage)).toBeGreaterThan(
      bayesianRating(obscure, catalogAverage),
    );
  });
});

describe("sortByRating", () => {
  it("orders books by Bayesian rating, best first, without mutating the input", () => {
    const input = [...books];
    const sorted = sortByRating(input, catalogAverage);
    expect(input).toEqual(books);
    for (let i = 1; i < sorted.length; i++) {
      expect(
        bayesianRating(sorted[i - 1], catalogAverage),
      ).toBeGreaterThanOrEqual(bayesianRating(sorted[i], catalogAverage));
    }
  });
});

describe("rankSimilarBooks", () => {
  it("leaves out the book itself and books with nothing in common", () => {
    const similar = rankSimilarBooks(sample, books, catalogAverage, 50);
    expect(similar).not.toContainEqual(sample);
    for (const book of similar) {
      const shared =
        book.categories.some((c) => sample.categories.includes(c)) ||
        book.moods.some((m) => sample.moods.includes(m));
      expect(shared).toBe(true);
    }
  });

  it("puts shared genres before shared moods and respects the limit", () => {
    const similar = rankSimilarBooks(sample, books, catalogAverage, 3);
    expect(similar).toHaveLength(3);
    expect(
      similar[0].categories.some((c) => sample.categories.includes(c)),
    ).toBe(true);
  });
});
