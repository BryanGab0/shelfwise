import { books } from "@data/books";
import {
  getReviewsByUser as mockReviewsByUser,
  getReviewsForBook as mockReviewsForBook,
} from "@data/reviews";
import { users, viewerId } from "@data/users";
import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";

import { createPrismaClient } from "../../prisma/client";
import { assertNotProductionEnv } from "../../prisma/seed/guard";
import { seedMockData } from "../../prisma/seed/mock-data";
import { genres, moods } from "@/types";
import { ProfileVisibility, Shelf } from "@/generated/prisma/client";
import * as mock from "@/lib/books";
import { getUserShelves as mockUserShelves } from "@/lib/profile";
import {
  searchBooks as mockSearchBooks,
  searchUsers as mockSearchUsers,
} from "@/lib/search";
import {
  getRecapYears as mockRecapYears,
  getYearInBooks as mockYearInBooks,
  prototypeToday,
} from "@/lib/year-in-books";
import { db } from "@/server/db";
import * as q from "@/server/queries";

// The query layer must return exactly what the prototype's mock selectors
// return for the same data, so the pages look identical when they switch.

assertNotProductionEnv(process.env);

const prisma = createPrismaClient();

beforeAll(async () => {
  await seedMockData(prisma);
});

afterAll(async () => {
  // Leave the database as the seed made it, for the next file and for builds.
  await seedMockData(prisma);
  await Promise.all([prisma.$disconnect(), db.$disconnect()]);
});

describe("book queries match the mock selectors", () => {
  it("lists the whole catalog in order", async () => {
    expect(await q.getAllBooks()).toEqual(books);
    expect(await q.getBookCount()).toBe(books.length);
    expect(await q.getBookSlugs()).toEqual(books.map((b) => b.slug));
    const ids = [books[3].id, books[0].id, "missing"];
    expect(await q.getBooksByIds(ids)).toEqual([books[0], books[3]]);
  });

  it("orders Trending and Top Rated the same way", async () => {
    expect(await q.getTrendingBooks(10)).toEqual(mock.getTrendingBooks(10));
    expect(await q.getTrendingBooks(books.length)).toEqual(
      mock.getTrendingBooks(books.length),
    );
    expect(await q.getTopRatedBooks(10)).toEqual(mock.getTopRatedBooks(10));
    expect(await q.getCatalogAverage()).toBe(mock.catalogAverageOf(books));
  });

  it("filters by genre and mood", async () => {
    for (const genre of genres) {
      expect(await q.getBooksByGenre(genre)).toEqual(
        mock.getBooksByGenre(genre),
      );
    }
    for (const mood of moods) {
      expect(await q.getBooksByMood(mood)).toEqual(mock.getBooksByMood(mood));
      expect((await q.getMoodCounts())[mood] ?? 0).toBe(
        mock.getBooksByMood(mood).length,
      );
    }
    expect(await q.getGenresWithBooks()).toEqual(mock.getGenresWithBooks());
  });

  it("finds a book with its histogram and similar books", async () => {
    for (const book of books) {
      expect(await q.getBookBySlug(book.slug)).toEqual(book);
      expect(await q.getRatingDistribution(book)).toEqual(
        mock.getRatingDistribution(book),
      );
      expect(await q.getSimilarBooks(book)).toEqual(mock.getSimilarBooks(book));
    }
    // Outside Next.js nothing is cached, so this makes many round trips.
  }, 120_000);

  it("sorts any list by the Bayesian rating", async () => {
    const list = mock.getBooksByGenre("fantasy");
    expect(await q.sortByRating(list)).toEqual(mock.sortByRating(list));
  });
});

describe("reader queries match the mock data", () => {
  it("finds readers by id and username, ignoring case", async () => {
    for (const user of users) {
      expect(await q.getUserById(user.id)).toEqual(user);
      expect(await q.getUserByUsername(user.username)).toEqual(user);
      expect(await q.getUserByUsername(user.username.toUpperCase())).toEqual(
        user,
      );
    }
    expect(await q.getAllUsers()).toEqual(users);
  });

  it("returns shelves, reviews and the Year in Books", async () => {
    expect(await q.getPrototypeToday()).toBe(prototypeToday);
    for (const user of users) {
      const shelves = await q.getUserShelves(user.id);
      expect(shelves).toEqual(mockUserShelves(user.id));
      expect(await q.getReviewsByUser(user.id)).toEqual(
        mockReviewsByUser(user.id),
      );
      const years = await q.getRecapYears(shelves.read);
      expect(years).toEqual(mockRecapYears(shelves.read));
      for (const year of years) {
        expect(await q.getYearInBooks(user, shelves.read, year)).toEqual(
          mockYearInBooks(user, shelves.read, year),
        );
      }
    }
    for (const book of books) {
      expect(await q.getReviewsForBook(book.id)).toEqual(
        mockReviewsForBook(book.id),
      );
    }
  }, 120_000);

  it("searches books and readers with the same ranking", async () => {
    const queries = [
      "dune",
      "le",
      "the",
      "marquez",
      "hail mary",
      "9780593135204",
      "theo",
      "reads",
      "zzzz",
      "",
      "  ",
    ];
    for (const query of queries) {
      expect(await q.searchBooks(query)).toEqual(mockSearchBooks(query));
      expect(await q.searchUsers(query)).toEqual(mockSearchUsers(query));
    }
  }, 120_000);
});

describe("input validation", () => {
  it("treats malformed input as not found", async () => {
    expect(await q.getBookBySlug("../etc/passwd")).toBeUndefined();
    expect(await q.getBookBySlug("x".repeat(500))).toBeUndefined();
    expect(await q.getUserByUsername("a b")).toBeUndefined();
    expect(await q.getUserByUsername("")).toBeUndefined();
    expect(await q.getUserById("'; DROP TABLE")).toBeUndefined();
    // @ts-expect-error an unknown genre from a URL
    expect(await q.getBooksByGenre("cooking")).toEqual([]);
    // @ts-expect-error an unknown mood from a URL
    expect(await q.getBooksByMood("sleepy")).toEqual([]);
    expect(await q.searchBooks("a".repeat(201))).toEqual([]);
  });

  it("rejects limits out of range", async () => {
    await expect(q.getTrendingBooks(0)).rejects.toThrow();
    await expect(q.getTopRatedBooks(1.5)).rejects.toThrow();
  });
});

describe("visibility rules", () => {
  const reviewer = users.find(
    (u) => u.id !== viewerId && mockReviewsByUser(u.id).length > 0,
  )!;
  const review = mockReviewsByUser(reviewer.id)[0];

  beforeEach(async () => {
    await seedMockData(prisma);
  });

  it("hides every trace of a deactivated account", async () => {
    const book = books.find((b) => b.id === review.bookId)!;
    const before = await q.getBookBySlug(book.slug);
    await prisma.user.update({
      where: { id: reviewer.id },
      data: { deletedAt: new Date() },
    });

    expect(await q.getUserById(reviewer.id)).toBeUndefined();
    expect(await q.getUserByUsername(reviewer.username)).toBeUndefined();
    expect(await q.getUsersByIds([reviewer.id])).toEqual([]);
    expect(await q.getAllUsers()).not.toContainEqual(
      expect.objectContaining({ id: reviewer.id }),
    );
    expect(await q.searchUsers(reviewer.username)).toEqual([]);
    expect(await q.getProfile(reviewer.id)).toBeNull();
    expect(await q.getReviewsByUser(reviewer.id)).toEqual([]);
    expect(await q.getUserShelves(reviewer.id)).toEqual({
      wantToRead: [],
      reading: [],
      read: [],
    });
    expect(
      (await q.getReviewsForBook(review.bookId)).map((r) => r.id),
    ).not.toContain(review.id);
    // Averages come only from BookStats, which leaves the reader's ratings
    // out when the account is deactivated; reading a book never adds them back.
    expect(await q.getBookBySlug(book.slug)).toEqual(before);
  });

  it("shows a review hidden by moderation only to its author", async () => {
    await prisma.review.update({
      where: { id: review.id },
      data: { hiddenAt: new Date() },
    });
    const ids = async (viewer?: string) =>
      (await q.getReviewsForBook(review.bookId, viewer)).map((r) => r.id);

    expect(await ids()).not.toContain(review.id);
    expect(await ids(viewerId)).not.toContain(review.id);
    expect(await ids(reviewer.id)).toContain(review.id);
    expect(
      (await q.getReviewsByUser(reviewer.id, reviewer.id)).map((r) => r.id),
    ).toContain(review.id);
  });

  it("shows only the header of a private profile to other readers", async () => {
    await prisma.userSettings.update({
      where: { userId: reviewer.id },
      data: { profileVisibility: ProfileVisibility.PRIVATE },
    });

    expect(await q.getUserByUsername(reviewer.username)).toBeDefined();
    expect((await q.getProfile(reviewer.id))?.access.canSeeContent).toBe(false);
    expect(await q.getReviewsByUser(reviewer.id)).toEqual([]);
    expect(await q.getUserShelves(reviewer.id, viewerId)).toEqual({
      wantToRead: [],
      reading: [],
      read: [],
    });
    // The owner still sees everything.
    expect(await q.getUserShelves(reviewer.id, reviewer.id)).toEqual(
      mockUserShelves(reviewer.id),
    );
    expect(await q.getReviewsByUser(reviewer.id, reviewer.id)).toEqual(
      mockReviewsByUser(reviewer.id),
    );
  });

  it("hides the shelves a reader chose to hide", async () => {
    await prisma.userSettings.update({
      where: { userId: reviewer.id },
      data: { hiddenShelves: [Shelf.READ] },
    });
    const expected = mockUserShelves(reviewer.id);

    expect(await q.getUserShelves(reviewer.id)).toEqual({
      ...expected,
      read: [],
    });
    expect(await q.getUserShelves(reviewer.id, reviewer.id)).toEqual(expected);
  });
});
