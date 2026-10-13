import "server-only";

import { cacheLife } from "next/cache";

/** The calendar year, cached for a day so pages can still be prerendered. */
export async function getCurrentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}
