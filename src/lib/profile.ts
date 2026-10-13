import { books } from "@data/books";
import { shelfEntries } from "@data/shelves";
import { type Book, type Genre, type ShelfEntry, type ShelfId } from "@/types";
import { ratingSteps } from "@/lib/books";

export type ShelvedBook = { book: Book; entry: ShelfEntry };

function entryDate(entry: ShelfEntry) {
  return entry.finishedAt ?? entry.addedAt;
}

/** The reader's three system shelves, most recent first. */
export function getUserShelves(userId: string) {
  return groupShelves(
    shelfEntries
      .filter((e) => e.userId === userId)
      .flatMap((entry) => {
        const book = books.find((b) => b.id === entry.bookId);
        return book ? [{ book, entry }] : [];
      }),
  );
}

/** Splits shelved books into the three system shelves, most recent first. */
export function groupShelves(items: ShelvedBook[]) {
  const shelves: Record<ShelfId, ShelvedBook[]> = {
    wantToRead: [],
    reading: [],
    read: [],
  };
  [...items]
    .sort((a, b) => entryDate(b.entry).localeCompare(entryDate(a.entry)))
    .forEach((item) => shelves[item.entry.shelf].push(item));
  return shelves;
}

/**
 * Basic reading stats for one year: books and pages finished, the most read
 * genres and how the reader's ratings spread over half-star steps.
 */
export function getReadingStats(read: ShelvedBook[], year: number) {
  const finished = read.filter(
    ({ entry }) => entry.finishedAt?.startsWith(`${year}-`) ?? false,
  );

  const genreCounts = new Map<Genre, number>();
  finished.forEach(({ book }) =>
    book.categories.forEach((g) =>
      genreCounts.set(g, (genreCounts.get(g) ?? 0) + 1),
    ),
  );
  const topGenres = [...genreCounts]
    .map(([genre, count]) => ({ genre, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 4);

  const ratings = finished.flatMap(({ entry }) =>
    entry.rating === undefined ? [] : [entry.rating],
  );
  const ratingDistribution = ratingSteps.map((rating) => ({
    rating,
    count: ratings.filter((r) => r === rating).length,
  }));
  const averageRating = ratings.length
    ? ratings.reduce((sum, r) => sum + r, 0) / ratings.length
    : null;

  return {
    booksRead: finished.length,
    pagesRead: finished.reduce((sum, { book }) => sum + book.pageCount, 0),
    topGenres,
    ratingDistribution,
    ratingsCount: ratings.length,
    averageRating,
  };
}
