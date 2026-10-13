import "server-only";

import { cacheTag } from "next/cache";

import type { Review } from "@/types";
import { db } from "@/server/db";

import { idSchema, parseInput } from "./input";
import { ratingKey, toReview } from "./mappers";
import { getProfile } from "./profile";
import { visibleReviews } from "./visibility";

type ReviewWhere = NonNullable<
  Parameters<typeof db.review.findMany>[0]
>["where"];

/** Reviews with the star value each reader gave the book. */
async function findReviews(where: ReviewWhere) {
  const rows = await db.review.findMany({
    where,
    orderBy: [{ createdAt: "asc" }, { id: "asc" }],
  });
  const ratings = await db.rating.findMany({
    where: { OR: rows.map((r) => ({ userId: r.userId, bookId: r.bookId })) },
    select: { userId: true, bookId: true, value: true, ratedAt: true },
  });
  const byKey = new Map(ratings.map((r) => [ratingKey(r.userId, r.bookId), r]));
  return rows.map((row) =>
    toReview(row, byKey.get(ratingKey(row.userId, row.bookId))),
  );
}

/** A book's reviews, most liked first. */
export async function getReviewsForBook(
  bookId: string,
  viewerId?: string,
): Promise<Review[]> {
  "use cache";
  const valid = parseInput(idSchema, bookId);
  if (!valid) return [];
  cacheTag(`book:${valid}`, "reviews");
  const reviews = await findReviews({
    bookId: valid,
    ...visibleReviews(viewerId),
  });
  return reviews.sort((a, b) => b.likes - a.likes);
}

/** A reader's reviews, newest first. Empty for a private profile. */
export async function getReviewsByUser(
  userId: string,
  viewerId?: string,
): Promise<Review[]> {
  "use cache";
  const valid = parseInput(idSchema, userId);
  if (!valid) return [];
  cacheTag(`user:${valid}`, "reviews");
  const profile = await getProfile(valid, viewerId);
  if (!profile?.access.canSeeContent) return [];
  const reviews = await findReviews({
    userId: valid,
    ...visibleReviews(viewerId),
  });
  return reviews.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}
