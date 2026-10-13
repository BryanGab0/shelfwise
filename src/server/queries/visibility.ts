import "server-only";

import type { Prisma } from "@/generated/prisma/client";
import { ProfileVisibility } from "@/generated/prisma/client";
import { shelfIds as allShelfIds, type ShelfId } from "@/types";

import { shelfIds } from "./mappers";

// The visibility rules of docs/ARCHITECTURE.md §4.6, applied by every public
// query. `viewerId` is the reader looking at the page, or undefined for a
// signed-out visitor (and for every page until real sign-in exists).

/** Readers whose account is deactivated do not exist for anyone else. */
export const activeUser = { deletedAt: null } satisfies Prisma.UserWhereInput;

/**
 * Reviews by active readers. A review hidden by moderation stays visible to
 * its author only.
 */
export function visibleReviews(viewerId?: string): Prisma.ReviewWhereInput {
  return {
    user: activeUser,
    OR: viewerId
      ? [{ hiddenAt: null }, { userId: viewerId }]
      : [{ hiddenAt: null }],
  };
}

type Settings = {
  profileVisibility: ProfileVisibility;
  hiddenShelves: Prisma.UserSettingsGetPayload<object>["hiddenShelves"];
} | null;

/** What a viewer may see beyond the header of a reader's profile. */
export function profileAccess(
  ownerId: string,
  settings: Settings,
  viewerId?: string,
) {
  const isOwner = viewerId === ownerId;
  const isPublic =
    (settings?.profileVisibility ?? ProfileVisibility.PUBLIC) ===
    ProfileVisibility.PUBLIC;
  const hidden = new Set(
    isOwner ? [] : (settings?.hiddenShelves ?? []).map((s) => shelfIds[s]),
  );
  const canSeeContent = isOwner || isPublic;
  return {
    /** Private profiles show only the header to other readers. */
    canSeeContent,
    /** Shelves the viewer may see. */
    shelves: canSeeContent
      ? allShelfIds.filter((s) => !hidden.has(s))
      : ([] as ShelfId[]),
  };
}

export type ProfileAccess = ReturnType<typeof profileAccess>;
