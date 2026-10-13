"use server";

import type { Book, User } from "@/types";
import { searchBooks, searchUsers } from "@/server/queries";
import { parseInput, searchQuerySchema } from "@/server/queries/input";

export type SearchResults = { query: string; books: Book[]; readers: User[] };

/** Search as the reader types. Reads only; the query is validated again here. */
export async function search(query: unknown): Promise<SearchResults> {
  const valid = parseInput(searchQuerySchema, query) ?? "";
  const term = valid.trim();
  const [books, readers] = await Promise.all([
    searchBooks(term),
    searchUsers(term),
  ]);
  return { query: term, books, readers };
}
