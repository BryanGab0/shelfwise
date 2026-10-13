// URL slugs for book pages.

/** Lowercase ASCII words joined by hyphens: "Gabriel García Márquez" → "gabriel-garcia-marquez". */
export function slugify(text: string) {
  return text
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

type SluggableBook = {
  title: string;
  authors: string[];
  publishedDate: string;
};

/**
 * Picks a unique slug for a book: the title, then the title plus the first
 * author's full name, then that plus the publication year. A numeric suffix
 * is the last resort. `taken` holds the slugs already in use.
 */
export function uniqueBookSlug(book: SluggableBook, taken: Set<string>) {
  const title = slugify(book.title);
  const author = slugify(`${book.title} ${book.authors[0] ?? ""}`);
  const year = `${author}-${book.publishedDate.slice(0, 4)}`;

  for (const candidate of [title, author, year]) {
    if (!taken.has(candidate)) return candidate;
  }
  let n = 2;
  while (taken.has(`${year}-${n}`)) n++;
  return `${year}-${n}`;
}
