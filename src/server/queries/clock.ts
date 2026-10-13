import "server-only";

import { cacheTag } from "next/cache";

import { db } from "@/server/db";

import { day } from "./mappers";

/**
 * The prototype has no clock of its own: "today" is the newest date on any
 * shelf (added, finished or rated), so the current year and its months line
 * up with the data. Real dates arrive with the recap step.
 */
export async function getPrototypeToday() {
  "use cache";
  cacheTag("shelves");
  const [row] = await db.$queryRaw<{ newest: Date | null }[]>`
    SELECT GREATEST(MAX(s."addedAt"), MAX(s."finishedAt"), MAX(r."ratedAt")) AS newest
    FROM "ShelfEntry" s
    LEFT JOIN "Rating" r ON r."userId" = s."userId" AND r."bookId" = s."bookId"
  `;
  return day(row?.newest ?? new Date(0));
}
