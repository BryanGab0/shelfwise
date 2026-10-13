// Loads the prototype's mock data (/data) into the database, for development,
// previews and tests. Mock rows keep their ids ("u7", "project-hail-mary",
// "r1") so the query layer can be compared against the prototype; real rows
// get cuids.

import { books } from "@data/books";
import { reviews } from "@data/reviews";
import { shelfEntries } from "@data/shelves";
import {
  users,
  viewerDefaultFollowing,
  viewerEmail,
  viewerId,
} from "@data/users";

import { genres, moods, type Pace as MockPace, type ShelfId } from "@/types";
import {
  ActivityType,
  CoverSource,
  Pace,
  Prisma,
  Shelf,
  type PrismaClient,
} from "@/generated/prisma/client";
import { collectEvents } from "@/lib/feed";
import { slugify } from "@/lib/slug";

import { assertOnlyMockReaders, MOCK_EMAIL_DOMAIN } from "./guard";
import { mockRatingDistribution } from "./histogram";

const shelves: Record<ShelfId, Shelf> = {
  wantToRead: Shelf.WANT_TO_READ,
  reading: Shelf.READING,
  read: Shelf.READ,
};

const paces: Record<MockPace, Pace> = {
  slow: Pace.SLOW,
  medium: Pace.MEDIUM,
  fast: Pace.FAST,
};

/** Mock dates are days ("2026-09-28"); they are stored at midnight UTC. */
const day = (date: string) => new Date(`${date}T00:00:00Z`);

/**
 * Creation time for the n-th mock row, one second apart, so the catalog and
 * the reader list keep the order of the mock files.
 */
const seedOrder = (n: number) => new Date(Date.UTC(2026, 0, 1) + n * 1000);

/** Stars (0.5–5) to half-star units (1–10). */
const halfStars = (stars: number) => Math.round(stars * 2);

export const mockEmail = (user: { id: string; username: string }) =>
  user.id === viewerId ? viewerEmail : `${user.username}${MOCK_EMAIL_DOMAIN}`;

export async function seedMockData(prisma: PrismaClient) {
  const existing = await prisma.user.findMany({ select: { email: true } });
  assertOnlyMockReaders(existing.map((u) => u.email));

  await prisma.$transaction(
    async (tx) => {
      // Start from an empty database. Table names come from the generated
      // client, never from input.
      const tables = Object.values(Prisma.ModelName)
        .map((name) => `"${name}"`)
        .join(", ");
      await tx.$executeRawUnsafe(`TRUNCATE ${tables} CASCADE`);

      // Fixed taxonomies.
      await tx.genre.createMany({
        data: genres.map((slug, position) => ({ slug, position })),
      });
      await tx.mood.createMany({
        data: moods.map((slug, position) => ({ slug, position })),
      });
      const genreIds = new Map(
        (await tx.genre.findMany()).map((g) => [g.slug, g.id]),
      );

      // Catalog.
      const authorNames = [...new Set(books.flatMap((b) => b.authors))];
      await tx.author.createMany({
        data: authorNames.map((name) => ({ name, slug: slugify(name) })),
      });
      const authorIds = new Map(
        (await tx.author.findMany()).map((a) => [a.name, a.id]),
      );

      await tx.book.createMany({
        data: books.map((b, i) => ({
          id: b.id,
          slug: b.slug,
          isbn13: b.industryIdentifiers[0]?.identifier,
          title: b.title,
          subtitle: b.subtitle,
          description: b.description,
          pageCount: b.pageCount,
          publishedDate: b.publishedDate,
          publisher: b.publisher,
          language: b.language,
          coverUrl: b.imageLinks.thumbnail,
          coverSource: CoverSource.PLACEHOLDER,
          coverPalette: b.cover,
          createdAt: seedOrder(i),
        })),
      });
      await tx.bookAuthor.createMany({
        data: books.flatMap((b) =>
          b.authors.map((name, position) => ({
            bookId: b.id,
            authorId: authorIds.get(name)!,
            position,
          })),
        ),
      });
      await tx.bookGenre.createMany({
        data: books.flatMap((b) =>
          b.categories.map((genre, position) => ({
            bookId: b.id,
            genreId: genreIds.get(genre)!,
            position,
          })),
        ),
      });

      // The prototype's community numbers (thousands of ratings, mood and
      // pace) are aggregates with no rows behind them, so they go straight
      // into BookStats. Moods keep their order as descending vote counts.
      await tx.bookStats.createMany({
        data: books.map((b) => ({
          bookId: b.id,
          ratingsCount: b.ratingsCount,
          ratingSum: Math.round(b.averageRating * 2 * b.ratingsCount),
          histogram: mockRatingDistribution(b).map((step) => step.count),
          reviewsCount: reviews.filter((r) => r.bookId === b.id).length,
          shelvedCount: shelfEntries.filter((e) => e.bookId === b.id).length,
          moodCounts: Object.fromEntries(
            b.moods.map((mood, i) => [mood, b.moods.length - i]),
          ),
          paceCounts: { [paces[b.pace]]: 1 },
          weeklyActivity: b.weeklyActivity,
        })),
      });

      // Readers.
      const onboardedAt = day("2026-01-01");
      await tx.user.createMany({
        data: users.map((u, i) => ({
          id: u.id,
          email: mockEmail(u),
          emailVerified: onboardedAt,
          name: u.displayName,
          username: u.username,
          bio: u.bio,
          avatarColor: u.avatarColor,
          isPlus: u.isPlus,
          onboardedAt,
          createdAt: seedOrder(i),
        })),
      });
      await tx.userSettings.createMany({
        data: users.map((u) => ({ userId: u.id })),
      });
      await tx.readingGoal.createMany({
        data: users.map((u) => ({
          userId: u.id,
          year: u.readingGoal.year,
          target: u.readingGoal.target,
        })),
      });
      // Follower counts on profiles are mock aggregates with no rows behind
      // them, so they go straight into UserStats. Only the viewer's default
      // follows exist as rows.
      await tx.userStats.createMany({
        data: users.map((u) => ({
          userId: u.id,
          followersCount: u.followers,
          followingCount: u.following,
        })),
      });
      await tx.follow.createMany({
        data: viewerDefaultFollowing.map((followingId) => ({
          followerId: viewerId,
          followingId,
        })),
      });

      // Shelves and ratings.
      await tx.shelfEntry.createMany({
        data: shelfEntries.map((e, i) => ({
          userId: e.userId,
          bookId: e.bookId,
          shelf: shelves[e.shelf],
          addedAt: day(e.addedAt),
          startedAt: e.shelf === "reading" ? day(e.addedAt) : undefined,
          finishedAt: e.finishedAt ? day(e.finishedAt) : undefined,
          currentPage: e.currentPage,
          createdAt: seedOrder(i),
        })),
      });

      const ratings = new Map<string, Prisma.RatingCreateManyInput>();
      for (const e of shelfEntries) {
        if (e.rating === undefined) continue;
        ratings.set(`${e.userId}/${e.bookId}`, {
          userId: e.userId,
          bookId: e.bookId,
          value: halfStars(e.rating),
          ratedAt: day(e.ratedAt ?? e.finishedAt ?? e.addedAt),
        });
      }
      // A review carries a rating even when the book is not on a shelf.
      for (const r of reviews) {
        const key = `${r.userId}/${r.bookId}`;
        if (ratings.has(key)) continue;
        ratings.set(key, {
          userId: r.userId,
          bookId: r.bookId,
          value: halfStars(r.rating),
          ratedAt: day(r.createdAt),
        });
      }
      await tx.rating.createMany({ data: [...ratings.values()] });

      // Reviews and the activity feed.
      await tx.review.createMany({
        data: reviews.map((r) => ({
          id: r.id,
          userId: r.userId,
          bookId: r.bookId,
          body: r.body,
          hasSpoilers: r.hasSpoilers,
          likesCount: r.likes,
          createdAt: day(r.createdAt),
        })),
      });
      await tx.activity.createMany({
        data: collectEvents().map((e) => ({
          actorId: e.userId,
          type: ActivityType[e.type.toUpperCase() as keyof typeof ActivityType],
          bookId: e.book.id,
          reviewId: e.review?.id,
          createdAt: day(e.date),
        })),
      });
    },
    { timeout: 60_000 },
  );
}
