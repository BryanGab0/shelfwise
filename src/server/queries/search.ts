import "server-only";

import type { Book, User } from "@/types";
import { rankBooks, rankUsers } from "@/lib/search";

import { getAllBooks, getCatalogAverage } from "./books";
import { parseInput, searchQuerySchema } from "./input";
import { getAllUsers } from "./users";

// Search over the catalog in our database, with the prototype's ranking. The
// external catalog search and its full-text index come with the catalog step.

/**
 * Books matching the query by title, subtitle, author or ISBN. Every word of
 * the query must match.
 */
export async function searchBooks(query: string): Promise<Book[]> {
  const valid = parseInput(searchQuerySchema, query);
  if (!valid?.trim()) return [];
  const [books, catalogAverage] = await Promise.all([
    getAllBooks(),
    getCatalogAverage(),
  ]);
  return rankBooks(books, valid, catalogAverage);
}

/** Readers whose name or username matches every word of the query. */
export async function searchUsers(query: string): Promise<User[]> {
  const valid = parseInput(searchQuerySchema, query);
  if (!valid?.trim()) return [];
  return rankUsers(await getAllUsers(), valid);
}
