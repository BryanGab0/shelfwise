// The prototype's selectors over the mock files in /data. The query layer
// must return exactly what these return for the seeded database.

import { books } from "@data/books";
import { shelfEntries } from "@data/shelves";
import { users } from "@data/users";

import { mockRatingDistribution } from "../../../prisma/seed/histogram";
import { genres, type Genre, type Mood, type User } from "@/types";
import {
  catalogAverageOf,
  rankSimilarBooks,
  sortByRating as sortBy,
} from "@/lib/books";
import { groupShelves, type ShelvedBook } from "@/lib/profile";
import { rankBooks, rankUsers } from "@/lib/search";
import {
  getRecapYears as recapYears,
  getYearInBooks as yearInBooks,
  recapCalendar,
} from "@/lib/year-in-books";

export { getReviewsByUser, getReviewsForBook } from "@data/reviews";

export const catalogAverage = catalogAverageOf(books);

export const getRatingDistribution = mockRatingDistribution;

export const sortByRating = (list: typeof books) =>
  sortBy(list, catalogAverage);

export const getTrendingBooks = (limit: number) =>
  [...books]
    .sort((a, b) => b.weeklyActivity - a.weeklyActivity)
    .slice(0, limit);

export const getTopRatedBooks = (limit: number) =>
  sortByRating(books).slice(0, limit);

export const getBooksByMood = (mood: Mood) =>
  books.filter((b) => b.moods.includes(mood));

export const getBooksByGenre = (genre: Genre) =>
  books.filter((b) => b.categories.includes(genre));

export const getGenresWithBooks = () =>
  genres
    .map((genre) => ({ genre, books: getBooksByGenre(genre) }))
    .filter((g) => g.books.length > 0);

export const getSimilarBooks = (book: (typeof books)[number]) =>
  rankSimilarBooks(book, books, catalogAverage, 8);

export const getUserShelves = (userId: string) =>
  groupShelves(
    shelfEntries
      .filter((e) => e.userId === userId)
      .map((entry) => ({
        book: books.find((b) => b.id === entry.bookId)!,
        entry,
      })),
  );

export const searchBooks = (query: string) =>
  rankBooks(books, query, catalogAverage);

export const searchUsers = (query: string) => rankUsers(users, query);

/** The newest date in the mock shelves. */
export const prototypeToday = shelfEntries
  .flatMap((e) => [e.addedAt, e.finishedAt ?? "", e.ratedAt ?? ""])
  .reduce((max, d) => (d > max ? d : max), "");

const { currentYear } = recapCalendar(prototypeToday);

export const getRecapYears = (read: ShelvedBook[]) =>
  recapYears(read, currentYear);

export const getYearInBooks = (user: User, read: ShelvedBook[], year: number) =>
  yearInBooks(user, read, year, { today: prototypeToday, catalogAverage });
