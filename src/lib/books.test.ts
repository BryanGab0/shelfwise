import { describe, expect, it } from "vitest";
import { books } from "@data/books";
import { type Book } from "@/types";
import {
  bayesianRating,
  getRatingDistribution,
  getTopRatedBooks,
  getTrendingBooks,
  ratingSteps,
  sortByRating,
} from "@/lib/books";

const sample = books[0];
const withRatings = (averageRating: number, ratingsCount: number): Book => ({
  ...sample,
  averageRating,
  ratingsCount,
});

describe("bayesianRating", () => {
  const catalogAverage = bayesianRating(withRatings(5, 0));

  it("is the catalog average when a book has no ratings", () => {
    const averages = books.map((b) => b.averageRating);
    expect(catalogAverage).toBeGreaterThanOrEqual(Math.min(...averages));
    expect(catalogAverage).toBeLessThanOrEqual(Math.max(...averages));
    expect(bayesianRating(withRatings(1, 0))).toBeCloseTo(catalogAverage);
  });

  it("approaches the book's own average as ratings grow", () => {
    expect(bayesianRating(withRatings(4.9, 10_000_000))).toBeCloseTo(4.9, 2);
  });

  it("weighs the book and the catalog equally at 500 ratings", () => {
    expect(bayesianRating(withRatings(5, 500))).toBeCloseTo(
      (5 + catalogAverage) / 2,
    );
  });

  it("ranks a well-rated book with many ratings above a perfect one with few", () => {
    const popular = withRatings(4.6, 50_000);
    const obscure = withRatings(5, 3);
    expect(bayesianRating(popular)).toBeGreaterThan(bayesianRating(obscure));
  });
});

describe("sortByRating", () => {
  it("orders books by Bayesian rating, best first, without mutating the input", () => {
    const input = [...books];
    const sorted = sortByRating(input);
    expect(input).toEqual(books);
    for (let i = 1; i < sorted.length; i++) {
      expect(bayesianRating(sorted[i - 1])).toBeGreaterThanOrEqual(
        bayesianRating(sorted[i]),
      );
    }
  });

  it("feeds the Top Rated list", () => {
    expect(getTopRatedBooks(5)).toEqual(sortByRating(books).slice(0, 5));
  });
});

describe("getTrendingBooks", () => {
  it("orders books by weekly activity", () => {
    const trending = getTrendingBooks(5);
    expect(trending).toHaveLength(5);
    for (let i = 1; i < trending.length; i++) {
      expect(trending[i - 1].weeklyActivity).toBeGreaterThanOrEqual(
        trending[i].weeklyActivity,
      );
    }
  });
});

describe("getRatingDistribution", () => {
  it("covers every half-star step and adds up to the ratings count", () => {
    for (const book of books) {
      const distribution = getRatingDistribution(book);
      expect(distribution.map((d) => d.rating)).toEqual([...ratingSteps]);
      expect(distribution.reduce((sum, d) => sum + d.count, 0)).toBe(
        book.ratingsCount,
      );
    }
  });
});
