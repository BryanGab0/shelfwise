import "server-only";

import type { User } from "@/types";
import type { ShelvedBook } from "@/lib/profile";
import {
  getRecapYears as recapYears,
  getYearInBooks as yearInBooks,
  recapCalendar,
  type RecapContext,
} from "@/lib/year-in-books";

import { getCatalogAverage } from "./books";
import { getPrototypeToday } from "./clock";

// Year in Books, under the names of src/lib/year-in-books.ts. The recap math
// stays in that file; these add today's date and the catalog average.

export async function getRecapContext(): Promise<RecapContext> {
  const [today, catalogAverage] = await Promise.all([
    getPrototypeToday(),
    getCatalogAverage(),
  ]);
  return { today, catalogAverage };
}

/** Current year and month, for the profile and the goal pace line. */
export async function getRecapCalendar() {
  return recapCalendar(await getPrototypeToday());
}

/** Years with a Year in Books for this reader, newest first. */
export async function getRecapYears(read: ShelvedBook[]) {
  return recapYears(read, (await getRecapCalendar()).currentYear);
}

export async function getYearInBooks(
  user: User,
  read: ShelvedBook[],
  year: number,
) {
  return yearInBooks(user, read, year, await getRecapContext());
}
