import { describe, expect, it } from "vitest";
import { books } from "@data/books";
import { ratingSteps } from "@/lib/books";

import { mockRatingDistribution } from "./histogram";

describe("mockRatingDistribution", () => {
  it("covers every half-star step and adds up to the ratings count", () => {
    for (const book of books) {
      const distribution = mockRatingDistribution(book);
      expect(distribution.map((d) => d.rating)).toEqual([...ratingSteps]);
      expect(distribution.reduce((sum, d) => sum + d.count, 0)).toBe(
        book.ratingsCount,
      );
    }
  });
});
