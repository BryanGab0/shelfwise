import { books, genres, type Book, type Genre, type Mood } from "@data/books";

// Number of ratings a book needs before its own average outweighs the
// catalog average in the Bayesian score.
const BAYESIAN_MIN_RATINGS = 500;

const catalogAverage =
  books.reduce((sum, b) => sum + b.averageRating * b.ratingsCount, 0) /
  books.reduce((sum, b) => sum + b.ratingsCount, 0);

export function bayesianRating(book: Book) {
  const v = book.ratingsCount;
  const m = BAYESIAN_MIN_RATINGS;
  return (v / (v + m)) * book.averageRating + (m / (v + m)) * catalogAverage;
}

export function getTrendingBooks(limit = 10) {
  return [...books]
    .sort((a, b) => b.weeklyActivity - a.weeklyActivity)
    .slice(0, limit);
}

export function getTopRatedBooks(limit = 10) {
  return [...books]
    .sort((a, b) => bayesianRating(b) - bayesianRating(a))
    .slice(0, limit);
}

export function getBooksByMood(mood: Mood) {
  return books.filter((b) => b.moods.includes(mood));
}

export function getBooksByGenre(genre: Genre) {
  return books.filter((b) => b.categories.includes(genre));
}

export function getGenresWithBooks() {
  return genres
    .map((genre) => ({ genre, books: getBooksByGenre(genre) }))
    .filter((g) => g.books.length > 0);
}
