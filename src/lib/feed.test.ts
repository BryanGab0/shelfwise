import { describe, expect, it } from "vitest";
import { users } from "@data/users";
import { activityTypes, getFeed, getSuggestedReaders } from "@/lib/feed";

const everyone = users.map((u) => u.id);

describe("getFeed", () => {
  it("is empty when the reader follows nobody", () => {
    expect(getFeed([])).toEqual([]);
  });

  it("only shows activity from followed readers", () => {
    const feed = getFeed(["u1", "u3"]);
    expect(feed.length).toBeGreaterThan(0);
    expect(new Set(feed.map((g) => g.user.id))).toEqual(new Set(["u1", "u3"]));
  });

  it("groups the same activity by the same reader on the same day", () => {
    const feed = getFeed(["u6"]);
    const finished = feed.find(
      (g) => g.type === "finished" && g.date === "2026-10-10",
    );
    expect(finished?.items.map((i) => i.book.id).sort()).toEqual([
      "the-midnight-library",
      "the-thursday-murder-club",
    ]);
    const ids = feed.map((g) => g.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("shows a later rating as its own activity, unless the book was reviewed", () => {
    const rated = getFeed(["u3"]).filter((g) => g.type === "rated");
    expect(rated).toHaveLength(1);
    expect(rated[0].date).toBe("2026-10-10");
    // Dune was rated the same day, but its rating lives in u3's review.
    expect(rated[0].items.map((i) => i.book.id).sort()).toEqual([
      "mexican-gothic",
      "yellowface",
    ]);
  });

  it("keeps only the last 30 days, counted from the newest activity", () => {
    const dates = getFeed(everyone).map((g) => g.date);
    expect(dates[0]).toBe("2026-10-11");
    expect(dates.every((d) => d >= "2026-09-11")).toBe(true);
  });

  it("sorts by day, newest first, then by activity type", () => {
    const feed = getFeed(everyone);
    for (let i = 1; i < feed.length; i++) {
      const [a, b] = [feed[i - 1], feed[i]];
      expect(a.date >= b.date).toBe(true);
      if (a.date === b.date) {
        expect(activityTypes.indexOf(a.type)).toBeLessThanOrEqual(
          activityTypes.indexOf(b.type),
        );
      }
    }
  });
});

describe("getSuggestedReaders", () => {
  it("leaves out the viewer and followed readers, most followed first", () => {
    const suggested = getSuggestedReaders(["u1"], "u7");
    const ids = suggested.map((u) => u.id);
    expect(ids).not.toContain("u1");
    expect(ids).not.toContain("u7");
    expect(ids).toHaveLength(users.length - 2);
    for (let i = 1; i < suggested.length; i++) {
      expect(suggested[i - 1].followers).toBeGreaterThanOrEqual(
        suggested[i].followers,
      );
    }
  });
});
