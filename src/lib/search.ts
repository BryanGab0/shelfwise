import { type Book, type User } from "@/types";
import { bayesianRating } from "@/lib/books";

// Search ranking, run on the server by src/server/queries/search.ts.

/** Lowercase, accent-free text so "Márquez" matches "marquez". */
function normalize(text: string) {
  return text.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

function tokens(query: string) {
  return normalize(query).split(/\s+/).filter(Boolean);
}

/** ISBNs are typed with hyphens or spaces; keep only digits (and a final X). */
function isbnDigits(query: string) {
  const compact = query.replace(/[\s-]/g, "");
  return /^\d{4,13}$/.test(compact) ? compact : null;
}

/**
 * Books matching the query by title, subtitle, author or ISBN. Every word of
 * the query must match. Title matches rank above author matches, and ties
 * fall back to the Bayesian rating.
 */
export function rankBooks(
  catalog: Book[],
  query: string,
  catalogAverage: number,
): Book[] {
  const words = tokens(query);
  if (words.length === 0) return [];
  const isbn = isbnDigits(query);

  const scored: { book: Book; score: number }[] = [];
  for (const book of catalog) {
    const title = normalize(`${book.title} ${book.subtitle ?? ""}`);
    const authors = normalize(book.authors.join(" "));

    if (
      isbn &&
      book.industryIdentifiers.some((i) => i.identifier.includes(isbn))
    ) {
      scored.push({ book, score: 100 });
      continue;
    }

    if (!words.every((w) => title.includes(w) || authors.includes(w))) continue;

    const mainTitle = normalize(book.title);
    let score = 0;
    if (mainTitle === words.join(" ")) score += 50;
    else if (mainTitle.startsWith(words.join(" "))) score += 30;
    for (const w of words) {
      if (title.includes(w)) score += title.split(/\W+/).includes(w) ? 6 : 3;
      if (authors.includes(w)) score += 2;
    }
    scored.push({ book, score });
  }

  return scored
    .sort(
      (a, b) =>
        b.score - a.score ||
        bayesianRating(b.book, catalogAverage) -
          bayesianRating(a.book, catalogAverage),
    )
    .map(({ book }) => book);
}

/** Readers whose name or username matches every word of the query, most followed first. */
export function rankUsers(readers: User[], query: string): User[] {
  const words = tokens(query);
  if (words.length === 0) return [];

  return readers
    .filter((user) => {
      const text = normalize(`${user.displayName} ${user.username}`);
      return words.every((w) => text.includes(w));
    })
    .sort((a, b) => b.followers - a.followers);
}
