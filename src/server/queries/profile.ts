import "server-only";

import { cacheTag } from "next/cache";

import type { ShelfId } from "@/types";
import { groupShelves, type ShelvedBook } from "@/lib/profile";
import { db } from "@/server/db";

import { idSchema, parseInput } from "./input";
import {
  bookInclude,
  ratingKey,
  shelfIds,
  toBook,
  toShelfEntry,
} from "./mappers";
import { activeUser, profileAccess, type ProfileAccess } from "./visibility";

/**
 * What the viewer may see of an active reader's profile, or null when the
 * reader does not exist or deactivated the account.
 */
export async function getProfile(
  userId: string,
  viewerId?: string,
): Promise<{ access: ProfileAccess } | null> {
  "use cache";
  const valid = parseInput(idSchema, userId);
  if (!valid) return null;
  cacheTag(`user:${valid}`);
  const user = await db.user.findFirst({
    where: { id: valid, ...activeUser },
    select: { settings: true },
  });
  if (!user) return null;
  return { access: profileAccess(valid, user.settings, viewerId) };
}

/**
 * The reader's three system shelves, most recent first. Shelves the viewer
 * may not see (hidden shelves, private profiles) come back empty.
 */
export async function getUserShelves(userId: string, viewerId?: string) {
  "use cache";
  const empty = groupShelves([]);
  const valid = parseInput(idSchema, userId);
  if (!valid) return empty;
  cacheTag(`user:${valid}`, "shelves");
  const profile = await getProfile(valid, viewerId);
  if (!profile) return empty;
  const visible = new Set<ShelfId>(profile.access.shelves);

  const [entries, ratings] = await Promise.all([
    db.shelfEntry.findMany({
      where: { userId: valid },
      include: { book: { include: bookInclude } },
      orderBy: [{ createdAt: "asc" }, { bookId: "asc" }],
    }),
    db.rating.findMany({
      where: { userId: valid },
      select: { userId: true, bookId: true, value: true, ratedAt: true },
    }),
  ]);
  const byKey = new Map(ratings.map((r) => [ratingKey(r.userId, r.bookId), r]));

  const items: ShelvedBook[] = entries
    .filter((e) => visible.has(shelfIds[e.shelf]))
    .map(({ book, ...entry }) => ({
      book: toBook(book),
      entry: toShelfEntry(
        entry,
        byKey.get(ratingKey(entry.userId, entry.bookId)),
      ),
    }));
  return groupShelves(items);
}
