// Domain types for reading shelves. A book sits on at most one of the three
// system shelves per reader.

export const shelfIds = ["wantToRead", "reading", "read"] as const;

export type ShelfId = (typeof shelfIds)[number];

export type ShelfEntry = {
  userId: string;
  bookId: string;
  shelf: ShelfId;
  addedAt: string;
  /** Current page, for books on the Reading shelf. */
  currentPage?: number;
  /** Finish date and optional rating, for books on the Read shelf. */
  finishedAt?: string;
  rating?: number;
  /** When the rating was given, if later than the finish date. */
  ratedAt?: string;
};
