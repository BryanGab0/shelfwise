import { describe, expect, it } from "vitest";
import { books } from "@data/books";
import { shelfEntries } from "@data/shelves";
import { getUser } from "@data/users";
import { catalogAverageOf } from "@/lib/books";
import { groupShelves } from "@/lib/profile";
import {
  firstName,
  getRecapYears,
  getYearInBooks,
  recapCalendar,
} from "@/lib/year-in-books";

const marisol = getUser("u1")!;
const read = groupShelves(
  shelfEntries
    .filter((e) => e.userId === "u1")
    .map((entry) => ({
      book: books.find((b) => b.id === entry.bookId)!,
      entry,
    })),
).read;
const today = "2026-10-11";
const context = { today, catalogAverage: catalogAverageOf(books) };
const { currentYear } = recapCalendar(today);

describe("recapCalendar", () => {
  it("gives the year and the months left after the current one", () => {
    expect(recapCalendar(today)).toEqual({
      currentYear: 2026,
      currentMonth: 9,
      monthsLeftInYear: 2,
    });
    expect(recapCalendar("2026-12-01").monthsLeftInYear).toBe(0);
  });
});

describe("getRecapYears", () => {
  it("lists the years with finished books, newest first", () => {
    expect(getRecapYears(read, currentYear)).toEqual([2026, 2025]);
  });

  it("always includes the current year", () => {
    expect(getRecapYears([], currentYear)).toEqual([currentYear]);
  });
});

describe("getYearInBooks", () => {
  const recap = getYearInBooks(marisol, read, 2026, context);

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
    expect(getYearInBooks(marisol, read, 2025, context).goal).toBeNull();
  });

  it("is not the current year for a past recap", () => {
    const past = getYearInBooks(marisol, read, 2025, context);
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
