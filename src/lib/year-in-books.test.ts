import { describe, expect, it } from "vitest";
import { getUser } from "@data/users";
import { getUserShelves } from "@/lib/profile";
import {
  currentYear,
  firstName,
  getRecapYears,
  getYearInBooks,
  monthsLeftInYear,
  prototypeToday,
} from "@/lib/year-in-books";

const marisol = getUser("u1")!;
const read = getUserShelves("u1").read;

describe("prototype clock", () => {
  it("uses the newest date in the mock shelves as today", () => {
    expect(prototypeToday).toBe("2026-10-11");
    expect(currentYear).toBe(2026);
    expect(monthsLeftInYear).toBe(2);
  });
});

describe("getRecapYears", () => {
  it("lists the years with finished books, newest first", () => {
    expect(getRecapYears(read)).toEqual([2026, 2025]);
  });

  it("always includes the current year", () => {
    expect(getRecapYears([])).toEqual([currentYear]);
  });
});

describe("getYearInBooks", () => {
  const recap = getYearInBooks(marisol, read, 2026);

  it("counts the books and pages finished that year", () => {
    expect(recap.booksRead).toBe(9);
    expect(recap.books).toHaveLength(9);
    expect(recap.pagesRead).toBe(
      recap.books.reduce((sum, { book }) => sum + book.pageCount, 0),
    );
  });

  it("lists the books in reading order", () => {
    const dates = recap.books.map(({ entry }) => entry.finishedAt!);
    expect(dates).toEqual([...dates].sort());
  });

  it("spreads the books over the months and marks the months to come", () => {
    expect(recap.months.map((m) => m.count)).toEqual([
      1, 1, 1, 1, 1, 0, 1, 1, 2, 0, 0, 0,
    ]);
    expect(recap.months.filter((m) => m.upcoming).map((m) => m.month)).toEqual([
      10, 11,
    ]);
  });

  it("keeps every top-rated tie, the most recent read first", () => {
    expect(recap.topRated.map(({ book }) => book.id)).toEqual([
      "the-seven-husbands-of-evelyn-hugo",
      "project-hail-mary",
      "piranesi",
    ]);
  });

  it("averages the reader's own ratings", () => {
    expect(recap.ratingsCount).toBe(9);
    expect(recap.averageRating).toBeCloseTo(39 / 9);
  });

  it("finds the longest book", () => {
    const longest = Math.max(...recap.books.map(({ book }) => book.pageCount));
    expect(recap.longest?.book.pageCount).toBe(longest);
  });

  it("shows the reading goal only for its year", () => {
    expect(recap.goal).toEqual({ year: 2026, target: 12 });
    expect(getYearInBooks(marisol, read, 2025).goal).toBeNull();
  });

  it("is not the current year for a past recap", () => {
    const past = getYearInBooks(marisol, read, 2025);
    expect(past.isCurrentYear).toBe(false);
    expect(past.months.some((m) => m.upcoming)).toBe(false);
    expect(past.booksRead).toBe(4);
  });
});

describe("firstName", () => {
  it("takes the first word of the display name", () => {
    expect(firstName(marisol)).toBe("Marisol");
  });
});
