import { type Mood, type User } from "@/types";
import { bayesianRating } from "@/lib/books";
import { getReadingStats, type ShelvedBook } from "@/lib/profile";

// Year in Books math. "Today" comes from src/server/queries/clock.ts.

/** Current year and month for a "today" date (YYYY-MM-DD). */
export function recapCalendar(today: string) {
  const currentMonth = Number(today.slice(5, 7)) - 1;
  return {
    currentYear: Number(today.slice(0, 4)),
    currentMonth,
    /** Whole months after the current one, for the goal pace line. */
    monthsLeftInYear: 11 - currentMonth,
  };
}

/** What the recap needs besides the reader's books. */
export type RecapContext = { today: string; catalogAverage: number };

/** The recap speaks about the reader by first name. */
export function firstName(user: User) {
  return user.displayName.split(" ")[0];
}

function finishedYear({ entry }: ShelvedBook) {
  return Number(entry.finishedAt?.slice(0, 4));
}

/** Years with a Year in Books for this reader, newest first. */
export function getRecapYears(read: ShelvedBook[], thisYear: number) {
  const years = new Set([thisYear, ...read.map(finishedYear)]);
  return [...years].filter((y) => y <= thisYear).sort((a, b) => b - a);
}

/**
 * Everything the Year in Books tells: totals, goal, books per month, genres
 * and moods, highlights and the books themselves in reading order.
 */
export function getYearInBooks(
  user: User,
  read: ShelvedBook[],
  year: number,
  { today, catalogAverage }: RecapContext,
) {
  const { currentYear, currentMonth } = recapCalendar(today);
  const stats = getReadingStats(read, year);
  const finished = read
    .filter((item) => finishedYear(item) === year)
    .sort((a, b) => a.entry.finishedAt!.localeCompare(b.entry.finishedAt!));
  const isCurrentYear = year === currentYear;

  const months = Array.from({ length: 12 }, (_, month) => ({
    month,
    count: finished.filter(
      ({ entry }) => Number(entry.finishedAt!.slice(5, 7)) - 1 === month,
    ).length,
    upcoming: isCurrentYear && month > currentMonth,
  }));

  const moodCounts = new Map<Mood, number>();
  finished.forEach(({ book }) =>
    book.moods.forEach((m) => moodCounts.set(m, (moodCounts.get(m) ?? 0) + 1)),
  );
  const topMoods = [...moodCounts]
    .map(([mood, count]) => ({ mood, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 4);

  // Ties at the top rating are all kept; the most recent read leads.
  const rated = finished.filter(({ entry }) => entry.rating !== undefined);
  const best = Math.max(...rated.map(({ entry }) => entry.rating!));
  const topRated = rated
    .filter(({ entry }) => entry.rating === best)
    .sort(
      (a, b) =>
        b.entry.finishedAt!.localeCompare(a.entry.finishedAt!) ||
        bayesianRating(b.book, catalogAverage) -
          bayesianRating(a.book, catalogAverage),
    );

  const longest =
    [...finished].sort((a, b) => b.book.pageCount - a.book.pageCount)[0] ??
    null;

  return {
    year,
    isCurrentYear,
    books: finished,
    booksRead: stats.booksRead,
    pagesRead: stats.pagesRead,
    averageRating: stats.averageRating,
    ratingsCount: stats.ratingsCount,
    topGenres: stats.topGenres,
    topMoods,
    topRated,
    longest,
    months,
    goal: user.readingGoal.year === year ? user.readingGoal : null,
  };
}

export type YearInBooks = ReturnType<typeof getYearInBooks>;
