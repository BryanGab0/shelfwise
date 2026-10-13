import "server-only";

import type { Prisma } from "@/generated/prisma/client";
import { Pace, Shelf } from "@/generated/prisma/client";
import {
  moods,
  type Book,
  type Mood,
  type Pace as BookPace,
  type Review,
  type ShelfEntry,
  type ShelfId,
  type User,
} from "@/types";

// Turns database rows into the domain types the components already use, so
// the pages keep receiving the same shapes as in the prototype.

/** Dates are shown as days (YYYY-MM-DD), in UTC. */
export const day = (date: Date) => date.toISOString().slice(0, 10);

/** Half-star units (1–10) to stars (0.5–5). */
export const stars = (halfStars: number) => halfStars / 2;

// ─── Books ──────────────────────────────────────────────────────────────────

export const bookInclude = {
  authors: { include: { author: true }, orderBy: { position: "asc" } },
  genres: { include: { genre: true }, orderBy: { position: "asc" } },
  stats: true,
} satisfies Prisma.BookInclude;

/** Catalog order: the order books entered the catalog. */
export const catalogOrder = [
  { createdAt: "asc" },
  { id: "asc" },
] satisfies Prisma.BookOrderByWithRelationInput[];

type BookRow = Prisma.BookGetPayload<{ include: typeof bookInclude }>;

/** Placeholder colors for a book stored without a palette. */
const defaultCover: Book["cover"] = {
  background: "#2b2f4a",
  foreground: "#f3f4fa",
  accent: "#f5b84b",
  motif: "plain",
};

const paces: Record<Pace, BookPace> = {
  [Pace.SLOW]: "slow",
  [Pace.MEDIUM]: "medium",
  [Pace.FAST]: "fast",
};

function countsOf(json: Prisma.JsonValue | undefined) {
  if (!json || typeof json !== "object" || Array.isArray(json)) return [];
  return Object.entries(json).flatMap(([key, value]) =>
    typeof value === "number" && value > 0 ? [{ key, count: value }] : [],
  );
}

/** Voted moods, most voted first. Ties keep the order of the mood list. */
function topMoods(json: Prisma.JsonValue | undefined): Mood[] {
  return countsOf(json)
    .filter((c): c is { key: Mood; count: number } =>
      moods.includes(c.key as Mood),
    )
    .sort(
      (a, b) =>
        b.count - a.count || moods.indexOf(a.key) - moods.indexOf(b.key),
    )
    .map((c) => c.key);
}

/** The most voted pace, or medium before anyone has voted. */
function topPace(json: Prisma.JsonValue | undefined): BookPace {
  const [top] = countsOf(json)
    .filter((c) => c.key in paces)
    .sort((a, b) => b.count - a.count);
  return top ? paces[top.key as Pace] : "medium";
}

/** Average in stars, rounded to two decimals like the provider averages. */
function averageOf(ratingSum: number, ratingsCount: number) {
  if (ratingsCount === 0) return 0;
  return Math.round((ratingSum / ratingsCount / 2) * 100) / 100;
}

export function toBook(row: BookRow): Book {
  const stats = row.stats;
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    subtitle: row.subtitle ?? undefined,
    authors: row.authors.map((a) => a.author.name),
    publisher: row.publisher ?? "",
    publishedDate: row.publishedDate ?? "",
    pageCount: row.pageCount ?? 0,
    language: "en",
    industryIdentifiers: row.isbn13
      ? [{ type: "ISBN_13", identifier: row.isbn13 }]
      : [],
    categories: row.genres.map((g) => g.genre.slug) as Book["categories"],
    description: row.description ?? "",
    imageLinks: { thumbnail: row.coverUrl ?? "" },
    cover: (row.coverPalette as Book["cover"] | null) ?? defaultCover,
    averageRating: averageOf(stats?.ratingSum ?? 0, stats?.ratingsCount ?? 0),
    ratingsCount: stats?.ratingsCount ?? 0,
    weeklyActivity: stats?.weeklyActivity ?? 0,
    moods: topMoods(stats?.moodCounts),
    pace: topPace(stats?.paceCounts),
  };
}

// ─── Readers ────────────────────────────────────────────────────────────────

export const userInclude = {
  stats: true,
  readingGoals: { orderBy: { year: "desc" }, take: 1 },
} satisfies Prisma.UserInclude;

/** Reader list order: the order readers joined. */
export const joinOrder = [
  { createdAt: "asc" },
  { id: "asc" },
] satisfies Prisma.UserOrderByWithRelationInput[];

type UserRow = Prisma.UserGetPayload<{ include: typeof userInclude }>;

/**
 * `fallbackYear` is used for readers who never set a goal; their goal shows
 * as zero books.
 */
export function toUser(row: UserRow, fallbackYear: number): User {
  const goal = row.readingGoals[0];
  return {
    id: row.id,
    username: row.username ?? row.id,
    displayName: row.name ?? row.username ?? "",
    avatarColor: row.avatarColor,
    isPlus: row.isPlus,
    bio: row.bio ?? "",
    followers: row.stats?.followersCount ?? 0,
    following: row.stats?.followingCount ?? 0,
    readingGoal: goal
      ? { year: goal.year, target: goal.target }
      : { year: fallbackYear, target: 0 },
  };
}

// ─── Shelves and reviews ────────────────────────────────────────────────────

export const shelfIds: Record<Shelf, ShelfId> = {
  [Shelf.WANT_TO_READ]: "wantToRead",
  [Shelf.READING]: "reading",
  [Shelf.READ]: "read",
};

type ShelfRow = Prisma.ShelfEntryGetPayload<object>;
type RatingRow = Pick<Prisma.RatingGetPayload<object>, "value" | "ratedAt">;

export function toShelfEntry(row: ShelfRow, rating?: RatingRow): ShelfEntry {
  const finishedAt = row.finishedAt ? day(row.finishedAt) : undefined;
  const ratedAt = rating ? day(rating.ratedAt) : undefined;
  return {
    userId: row.userId,
    bookId: row.bookId,
    shelf: shelfIds[row.shelf],
    addedAt: day(row.addedAt),
    currentPage: row.currentPage ?? undefined,
    finishedAt,
    rating: rating ? stars(rating.value) : undefined,
    // Only a rating given after the finish day is an activity of its own.
    ratedAt: ratedAt && ratedAt !== finishedAt ? ratedAt : undefined,
  };
}

type ReviewRow = Prisma.ReviewGetPayload<object>;

export function toReview(row: ReviewRow, rating?: RatingRow): Review {
  return {
    id: row.id,
    bookId: row.bookId,
    userId: row.userId,
    rating: rating ? stars(rating.value) : 0,
    body: row.body,
    hasSpoilers: row.hasSpoilers,
    likes: row.likesCount,
    createdAt: day(row.createdAt),
  };
}

/** Key for looking up a reader's rating of a book. */
export const ratingKey = (userId: string, bookId: string) =>
  `${userId}/${bookId}`;
