import { type Book, type Review, type User } from "@/types";
import { books } from "@data/books";
import { reviews } from "@data/reviews";
import { shelfEntries } from "@data/shelves";
import { users } from "@data/users";

// Activity feed built from the mock reviews and shelves. In the real app this
// becomes an activity table; the grouping rules stay the same.

export const activityTypes = [
  "reviewed",
  "rated",
  "finished",
  "started",
  "shelved",
] as const;

export type ActivityType = (typeof activityTypes)[number];

export type ActivityItem = {
  book: Book;
  rating?: number;
  review?: Review;
};

/** Similar activities by one reader on one day, shown as a single entry. */
export type ActivityGroup = {
  id: string;
  user: User;
  type: ActivityType;
  /** Day of the activity, YYYY-MM-DD. */
  date: string;
  items: ActivityItem[];
};

/** How far back the feed goes, counted from the newest activity. */
const FEED_DAYS = 30;

export type ActivityEvent = {
  userId: string;
  type: ActivityType;
  date: string;
} & ActivityItem;

function bookById(id: string) {
  return books.find((b) => b.id === id);
}

/** Every activity in the mock data, one event per action. The seed turns these into `Activity` rows. */
export function collectEvents(): ActivityEvent[] {
  const events: ActivityEvent[] = [];

  for (const review of reviews) {
    const book = bookById(review.bookId);
    if (!book) continue;
    events.push({
      userId: review.userId,
      type: "reviewed",
      date: review.createdAt,
      book,
      rating: review.rating,
      review,
    });
  }

  for (const entry of shelfEntries) {
    const book = bookById(entry.bookId);
    if (!book) continue;
    const base = { userId: entry.userId, book };

    if (entry.shelf === "wantToRead") {
      events.push({ ...base, type: "shelved", date: entry.addedAt });
    } else if (entry.shelf === "reading") {
      events.push({ ...base, type: "started", date: entry.addedAt });
    } else if (entry.finishedAt) {
      // A rating given on a later day is its own activity; otherwise it is
      // shown with the finished book. Reviewed books carry their rating in
      // the review, so they don't get a separate "rated" entry.
      const ratedLater =
        entry.ratedAt !== undefined && entry.ratedAt !== entry.finishedAt;
      const reviewed = reviews.some(
        (r) => r.userId === entry.userId && r.bookId === entry.bookId,
      );
      events.push({
        ...base,
        type: "finished",
        date: entry.finishedAt,
        rating: ratedLater ? undefined : entry.rating,
      });
      if (ratedLater && entry.rating !== undefined && !reviewed) {
        events.push({
          ...base,
          type: "rated",
          date: entry.ratedAt!,
          rating: entry.rating,
        });
      }
    }
  }

  return events;
}

function daysBefore(date: string, days: number) {
  const d = new Date(`${date}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() - days);
  return d.toISOString().slice(0, 10);
}

/**
 * Activity of the given readers, newest day first. Activities of the same
 * type by the same reader on the same day are grouped together.
 */
export function getFeed(followingIds: string[]): ActivityGroup[] {
  const events = collectEvents();
  const newest = events.reduce((max, e) => (e.date > max ? e.date : max), "");
  const since = daysBefore(newest, FEED_DAYS);
  const following = new Set(followingIds);

  const groups = new Map<string, ActivityGroup>();
  for (const event of events) {
    if (!following.has(event.userId) || event.date < since) continue;
    const user = users.find((u) => u.id === event.userId);
    if (!user) continue;
    const id = `${event.userId}-${event.type}-${event.date}`;
    const group = groups.get(id) ?? {
      id,
      user,
      type: event.type,
      date: event.date,
      items: [],
    };
    group.items.push({
      book: event.book,
      rating: event.rating,
      review: event.review,
    });
    groups.set(id, group);
  }

  return [...groups.values()].sort(
    (a, b) =>
      b.date.localeCompare(a.date) ||
      activityTypes.indexOf(a.type) - activityTypes.indexOf(b.type) ||
      a.user.displayName.localeCompare(b.user.displayName),
  );
}

/** Readers to suggest: not followed yet, most followed first. */
export function getSuggestedReaders(followingIds: string[], viewerId: string) {
  return users
    .filter((u) => u.id !== viewerId && !followingIds.includes(u.id))
    .sort((a, b) => b.followers - a.followers);
}
