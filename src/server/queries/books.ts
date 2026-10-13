import "server-only";

import { cacheTag } from "next/cache";

import { genres, type Book, type Genre, type Mood } from "@/types";
import {
  catalogAverageOf,
  rankSimilarBooks,
  ratingSteps,
  sortByRating as sortByBayesianRating,
} from "@/lib/books";
import { db } from "@/server/db";

import {
  genreSchema,
  idSchema,
  limitSchema,
  moodSchema,
  parseInput,
  slugSchema,
} from "./input";
import { bookInclude, catalogOrder, toBook } from "./mappers";

// Book selectors, under the names the prototype used in src/lib/books.ts.
// Lists are tagged `books` plus their own tag; a single book is tagged
// `book:<id>` (docs/ARCHITECTURE.md §6).

/** Every book in catalog order. */
export async function getAllBooks(): Promise<Book[]> {
  "use cache";
  cacheTag("books");
  const rows = await db.book.findMany({
    include: bookInclude,
    orderBy: catalogOrder,
  });
  return rows.map(toBook);
}

export async function getBookCount() {
  "use cache";
  cacheTag("books");
  return db.book.count();
}

/** Every book slug, for prerendering book pages. */
export async function getBookSlugs() {
  "use cache";
  cacheTag("books");
  const rows = await db.book.findMany({
    select: { slug: true },
    orderBy: catalogOrder,
  });
  return rows.map((r) => r.slug);
}

/** Average rating of the whole catalog, the prior of the Bayesian score. */
export async function getCatalogAverage() {
  "use cache";
  cacheTag("books", "top-rated");
  return catalogAverageOf(await getAllBooks());
}

export async function getTrendingBooks(limit = 10): Promise<Book[]> {
  "use cache";
  cacheTag("books", "trending");
  const rows = await db.book.findMany({
    include: bookInclude,
    orderBy: [{ stats: { weeklyActivity: "desc" } }, ...catalogOrder],
    take: limitSchema.parse(limit),
  });
  return rows.map(toBook);
}

export async function getTopRatedBooks(limit = 10): Promise<Book[]> {
  "use cache";
  cacheTag("books", "top-rated");
  return (await sortByRating(await getAllBooks())).slice(
    0,
    limitSchema.parse(limit),
  );
}

/** Books ordered by their Bayesian-weighted rating, best first. */
export async function sortByRating(list: Book[]) {
  return sortByBayesianRating(list, await getCatalogAverage());
}

export async function getBooksByMood(mood: Mood): Promise<Book[]> {
  "use cache";
  const slug = parseInput(moodSchema, mood);
  if (!slug) return [];
  cacheTag("books", `mood:${slug}`);
  const rows = await db.book.findMany({
    where: { stats: { moodCounts: { path: [slug], gt: 0 } } },
    include: bookInclude,
    orderBy: catalogOrder,
  });
  return rows.map(toBook);
}

export async function getBooksByGenre(genre: Genre): Promise<Book[]> {
  "use cache";
  const slug = parseInput(genreSchema, genre);
  if (!slug) return [];
  cacheTag("books", `genre:${slug}`);
  const rows = await db.book.findMany({
    where: { genres: { some: { genre: { slug } } } },
    include: bookInclude,
    orderBy: catalogOrder,
  });
  return rows.map(toBook);
}

/** Genres that have books, in taxonomy order, each with its books. */
export async function getGenresWithBooks() {
  "use cache";
  cacheTag("books", ...genres.map((g) => `genre:${g}`));
  const books = await getAllBooks();
  return genres
    .map((genre) => ({
      genre,
      books: books.filter((b) => b.categories.includes(genre)),
    }))
    .filter((g) => g.books.length > 0);
}

/** Book counts per mood, for the mood chips. */
export async function getMoodCounts() {
  "use cache";
  cacheTag("books");
  const books = await getAllBooks();
  const counts: Partial<Record<Mood, number>> = {};
  for (const book of books)
    for (const mood of book.moods) counts[mood] = (counts[mood] ?? 0) + 1;
  return counts;
}

/** Books with the given ids, in catalog order. */
export async function getBooksByIds(ids: string[]): Promise<Book[]> {
  "use cache";
  const valid = ids.flatMap((id) => parseInput(idSchema, id) ?? []);
  cacheTag("books", ...valid.map((id) => `book:${id}`));
  const rows = await db.book.findMany({
    where: { id: { in: valid } },
    include: bookInclude,
    orderBy: catalogOrder,
  });
  return rows.map(toBook);
}

export async function getBookBySlug(slug: string): Promise<Book | undefined> {
  "use cache";
  const valid = parseInput(slugSchema, slug);
  if (!valid) return undefined;
  const row = await db.book.findUnique({
    where: { slug: valid },
    include: bookInclude,
  });
  if (!row) return undefined;
  cacheTag(`book:${row.id}`);
  return toBook(row);
}

/** Ratings per half-star step, from 0.5 to 5 stars. */
export async function getRatingDistribution(book: Book) {
  "use cache";
  cacheTag(`book:${book.id}`);
  const stats = await db.bookStats.findUnique({
    where: { bookId: book.id },
    select: { histogram: true },
  });
  return ratingSteps.map((rating, i) => ({
    rating,
    count: stats?.histogram[i] ?? 0,
  }));
}

/** Books sharing genres (weighted higher) and moods with the given book. */
export async function getSimilarBooks(book: Book, limit = 8): Promise<Book[]> {
  "use cache";
  cacheTag("books", `book:${book.id}`);
  return rankSimilarBooks(
    book,
    await getAllBooks(),
    await getCatalogAverage(),
    limitSchema.parse(limit),
  );
}
