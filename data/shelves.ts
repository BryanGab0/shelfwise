// Mock shelves for the visual prototype. A book sits on at most one of the
// three system shelves per reader. Ratings on finished books match the
// reader's reviews in `reviews.ts`.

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

function read(
  userId: string,
  bookId: string,
  finishedAt: string,
  rating?: number,
  ratedAt?: string,
): ShelfEntry {
  return {
    userId,
    bookId,
    shelf: "read",
    addedAt: finishedAt,
    finishedAt,
    rating,
    ratedAt,
  };
}

function reading(
  userId: string,
  bookId: string,
  addedAt: string,
  currentPage: number,
): ShelfEntry {
  return { userId, bookId, shelf: "reading", addedAt, currentPage };
}

function want(userId: string, bookId: string, addedAt: string): ShelfEntry {
  return { userId, bookId, shelf: "wantToRead", addedAt };
}

export const shelfEntries: ShelfEntry[] = [
  // u1 · marisol.reads
  read("u1", "the-seven-husbands-of-evelyn-hugo", "2026-09-29", 5),
  read("u1", "project-hail-mary", "2026-09-26", 5),
  read("u1", "circe", "2026-08-30", 4.5),
  read("u1", "the-thursday-murder-club", "2026-07-04", 3.5),
  read("u1", "piranesi", "2026-05-30", 5),
  read("u1", "klara-and-the-sun", "2026-04-22", 4.5),
  read("u1", "beach-read", "2026-03-08", 4),
  read("u1", "the-midnight-library", "2026-02-14", 3.5),
  read("u1", "fourth-wing", "2026-01-20", 4),
  read("u1", "dune", "2025-11-10", 4.5),
  read("u1", "gone-girl", "2025-08-16", 4),
  read("u1", "the-hobbit", "2025-06-01", 4),
  read("u1", "atomic-habits", "2025-02-09", 3),
  reading("u1", "tomorrow-and-tomorrow-and-tomorrow", "2026-10-03", 212),
  reading("u1", "mexican-gothic", "2026-10-08", 88),
  want("u1", "yellowface", "2026-10-06"),
  want("u1", "a-little-life", "2026-09-18"),
  want("u1", "the-silent-patient", "2026-08-11"),
  want("u1", "educated", "2026-06-02"),
  want("u1", "sapiens", "2026-03-27"),

  // u2 · theo_pages
  read("u2", "the-silent-patient", "2026-09-15", 3.5),
  read("u2", "dune", "2026-09-08", 5),
  read("u2", "project-hail-mary", "2026-08-28", 4),
  read("u2", "sapiens", "2026-03-02", 4),
  read("u2", "the-hobbit", "2026-01-12", 4.5),
  read("u2", "klara-and-the-sun", "2025-10-04", 3.5),
  reading("u2", "a-little-life", "2026-09-20", 340),
  want("u2", "piranesi", "2026-09-30"),
  want("u2", "circe", "2026-07-14"),
  want("u2", "gone-girl", "2026-04-09"),

  // u3 · nightstand
  read("u3", "the-silent-patient", "2026-10-03", 4),
  read("u3", "educated", "2026-09-04", 5),
  read("u3", "dune", "2026-08-17", 4, "2026-10-10"),
  read("u3", "yellowface", "2026-07-25", 4, "2026-10-10"),
  read("u3", "mexican-gothic", "2026-06-19", 3.5, "2026-10-10"),
  read("u3", "the-thursday-murder-club", "2026-04-02", 4),
  read("u3", "gone-girl", "2026-02-11", 4.5),
  reading("u3", "atomic-habits", "2026-10-05", 120),
  want("u3", "project-hail-mary", "2026-09-29"),
  want("u3", "the-seven-husbands-of-evelyn-hugo", "2026-08-02"),
  want("u3", "beach-read", "2026-05-15"),

  // u4 · dogeared
  read("u4", "the-midnight-library", "2026-09-28", 3.5),
  read("u4", "gone-girl", "2026-09-17", 4),
  read("u4", "project-hail-mary", "2026-09-12", 4.5),
  read("u4", "the-thursday-murder-club", "2026-05-10", 4),
  read("u4", "the-silent-patient", "2026-03-21", 4.5),
  read("u4", "yellowface", "2025-12-02", 3),
  reading("u4", "dune", "2026-09-30", 210),
  want("u4", "circe", "2026-08-21"),
  want("u4", "educated", "2026-06-30"),

  // u5 · inkandtea
  want("u5", "yellowface", "2026-10-11"),
  want("u5", "a-little-life", "2026-10-11"),
  read("u5", "fourth-wing", "2026-09-30", 4.5),
  read("u5", "the-midnight-library", "2026-09-06", 4),
  read("u5", "the-hobbit", "2026-08-25", 4.5),
  read("u5", "beach-read", "2026-06-14", 4),
  read("u5", "piranesi", "2026-04-09", 4.5),
  read("u5", "the-seven-husbands-of-evelyn-hugo", "2026-02-22", 4),
  read("u5", "atomic-habits", "2026-01-15", 3),
  reading("u5", "circe", "2026-10-02", 150),
  want("u5", "project-hail-mary", "2026-09-27"),
  want("u5", "mexican-gothic", "2026-09-01"),
  want("u5", "klara-and-the-sun", "2026-07-19"),
  want("u5", "dune", "2026-05-03"),

  // u6 · marginalia
  read("u6", "the-midnight-library", "2026-10-10", 3.5),
  read("u6", "the-thursday-murder-club", "2026-10-10", 4),
  read("u6", "circe", "2026-09-23", 5),
  read("u6", "fourth-wing", "2026-09-19", 3),
  read("u6", "piranesi", "2026-09-10", 5),
  read("u6", "yellowface", "2026-07-07", 4),
  read("u6", "klara-and-the-sun", "2026-05-18", 4),
  read("u6", "a-little-life", "2026-03-30", 4.5),
  read("u6", "tomorrow-and-tomorrow-and-tomorrow", "2026-01-28", 4.5),
  read("u6", "educated", "2025-08-14", 4.5),
  reading("u6", "sapiens", "2026-10-01", 97),
  want("u6", "the-silent-patient", "2026-10-09"),
  want("u6", "project-hail-mary", "2026-10-09"),
  want("u6", "the-hobbit", "2026-09-26"),
  want("u6", "gone-girl", "2026-08-08"),
  want("u6", "beach-read", "2026-04-17"),

  // u7 · alex.rivera (the signed-in reader in the prototype)
  read("u7", "the-hobbit", "2026-08-20", 4.5),
  reading("u7", "project-hail-mary", "2026-10-07", 140),
  want("u7", "circe", "2026-10-01"),
];
