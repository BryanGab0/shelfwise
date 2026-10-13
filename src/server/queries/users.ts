import "server-only";

import { cacheTag } from "next/cache";

import type { User } from "@/types";
import { recapCalendar } from "@/lib/year-in-books";
import { db } from "@/server/db";

import { getPrototypeToday } from "./clock";
import { idSchema, parseInput, usernameSchema } from "./input";
import { joinOrder, toUser, userInclude } from "./mappers";
import { activeUser } from "./visibility";

// Reader selectors. Deactivated accounts are never returned.

async function fallbackGoalYear() {
  return recapCalendar(await getPrototypeToday()).currentYear;
}

export async function getUserById(id: string): Promise<User | undefined> {
  "use cache";
  const valid = parseInput(idSchema, id);
  if (!valid) return undefined;
  cacheTag(`user:${valid}`);
  const row = await db.user.findFirst({
    where: { id: valid, ...activeUser },
    include: userInclude,
  });
  return row ? toUser(row, await fallbackGoalYear()) : undefined;
}

/** Usernames are matched regardless of case. */
export async function getUserByUsername(
  username: string,
): Promise<User | undefined> {
  "use cache";
  const valid = parseInput(usernameSchema, username);
  if (!valid) return undefined;
  const row = await db.user.findFirst({
    where: { username: valid, ...activeUser },
    include: userInclude,
  });
  if (!row) return undefined;
  cacheTag(`user:${row.id}`);
  return toUser(row, await fallbackGoalYear());
}

/** Active readers with the given ids, in join order. */
export async function getUsersByIds(ids: string[]): Promise<User[]> {
  "use cache";
  const valid = ids.flatMap((id) => parseInput(idSchema, id) ?? []);
  cacheTag("users", ...valid.map((id) => `user:${id}`));
  const [rows, year] = await Promise.all([
    db.user.findMany({
      where: { id: { in: valid }, ...activeUser },
      include: userInclude,
      orderBy: joinOrder,
    }),
    fallbackGoalYear(),
  ]);
  return rows.map((row) => toUser(row, year));
}

/** Every active reader with a username, in join order. */
export async function getAllUsers(): Promise<User[]> {
  "use cache";
  cacheTag("users");
  const [rows, year] = await Promise.all([
    db.user.findMany({
      where: { ...activeUser, username: { not: null } },
      include: userInclude,
      orderBy: joinOrder,
    }),
    fallbackGoalYear(),
  ]);
  return rows.map((row) => toUser(row, year));
}
