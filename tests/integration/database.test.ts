import { books } from "@data/books";
import { reviews } from "@data/reviews";
import { shelfEntries } from "@data/shelves";
import { users, viewerId } from "@data/users";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

import { createPrismaClient } from "../../prisma/client";
import { assertNotProductionEnv } from "../../prisma/seed/guard";
import { seedMockData } from "../../prisma/seed/mock-data";
import { Shelf } from "@/generated/prisma/client";

try {
  process.loadEnvFile();
} catch {
  // No .env file: the variables come from the environment.
}
assertNotProductionEnv(process.env);

const prisma = createPrismaClient();

beforeAll(async () => {
  await seedMockData(prisma);
});

afterAll(async () => {
  // Leave the database as the seed made it, for the next file and for builds.
  await seedMockData(prisma);
  await prisma.$disconnect();
});

describe("mock data seed", () => {
  it("loads every mock book, reader, shelf entry and review", async () => {
    expect(await prisma.book.count()).toBe(books.length);
    expect(await prisma.user.count()).toBe(users.length);
    expect(await prisma.shelfEntry.count()).toBe(shelfEntries.length);
    expect(await prisma.review.count()).toBe(reviews.length);
    expect(await prisma.bookStats.count()).toBe(books.length);
  });

  it("keeps slugs, author order and genres", async () => {
    const mock = books[0];
    const book = await prisma.book.findUniqueOrThrow({
      where: { slug: mock.slug },
      include: {
        authors: { include: { author: true }, orderBy: { position: "asc" } },
        genres: { include: { genre: true } },
      },
    });
    expect(book.authors.map((a) => a.author.name)).toEqual(mock.authors);
    expect(book.genres.map((g) => g.genre.slug).sort()).toEqual(
      [...mock.categories].sort(),
    );
  });

  it("stores ratings in half-star units", async () => {
    const values = await prisma.rating.findMany({ select: { value: true } });
    expect(values.length).toBeGreaterThan(0);
    for (const { value } of values) {
      expect(value).toBeGreaterThanOrEqual(1);
      expect(value).toBeLessThanOrEqual(10);
    }
  });

  it("can run again on a seeded database", async () => {
    await seedMockData(prisma);
    expect(await prisma.book.count()).toBe(books.length);
  });
});

describe("constraints", () => {
  const bookId = books[0].id;

  it("keeps a book on at most one shelf per reader", async () => {
    await prisma.shelfEntry.deleteMany({ where: { userId: viewerId, bookId } });
    await prisma.shelfEntry.create({
      data: {
        userId: viewerId,
        bookId,
        shelf: Shelf.READ,
        addedAt: new Date(),
      },
    });
    await expect(
      prisma.shelfEntry.create({
        data: {
          userId: viewerId,
          bookId,
          shelf: Shelf.READING,
          addedAt: new Date(),
        },
      }),
    ).rejects.toThrow();
  });

  it("rejects ratings outside 0.5 to 5 stars", async () => {
    await prisma.rating.deleteMany({ where: { userId: viewerId, bookId } });
    for (const value of [0, 11]) {
      await expect(
        prisma.rating.create({
          data: { userId: viewerId, bookId, value, ratedAt: new Date() },
        }),
      ).rejects.toThrow();
    }
  });

  it("does not let a reader follow themselves", async () => {
    await expect(
      prisma.follow.create({
        data: { followerId: viewerId, followingId: viewerId },
      }),
    ).rejects.toThrow();
  });

  it("treats usernames as case-insensitive", async () => {
    const viewer = await prisma.user.findUniqueOrThrow({
      where: { id: viewerId },
    });
    const found = await prisma.user.findUnique({
      where: { username: viewer.username!.toUpperCase() },
    });
    expect(found?.id).toBe(viewerId);
  });

  it("removes all of a reader's content when the reader is deleted", async () => {
    const userId = users.find((u) => u.id !== viewerId)!.id;
    await prisma.user.delete({ where: { id: userId } });

    const counts = await Promise.all([
      prisma.shelfEntry.count({ where: { userId } }),
      prisma.rating.count({ where: { userId } }),
      prisma.review.count({ where: { userId } }),
      prisma.activity.count({ where: { actorId: userId } }),
      prisma.follow.count({
        where: { OR: [{ followerId: userId }, { followingId: userId }] },
      }),
      prisma.userSettings.count({ where: { userId } }),
      prisma.readingGoal.count({ where: { userId } }),
    ]);
    expect(counts).toEqual([0, 0, 0, 0, 0, 0, 0]);
  });
});
