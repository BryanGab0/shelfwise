"use client";

import { Check, UserPlus } from "lucide-react";
import { useFormatter, useTranslations } from "next-intl";
import { useState } from "react";
import { viewerId } from "@data/users";
import { setFollowing, useSession } from "@/lib/session";
import { focusRing } from "@/lib/styles";
import { cn } from "@/lib/utils";

type ProfileConnectionsProps = {
  userId: string;
  name: string;
  booksRead: number;
  reviews: number;
  followers: number;
  following: number;
};

/**
 * Profile counters and the Follow toggle. Following is simulated on the
 * client for the prototype, and it adds the visitor to the follower count.
 * Signed in, it updates the session so the feed follows along; the toggle is
 * hidden on the viewer's own profile.
 */
export function ProfileConnections({
  userId,
  name,
  booksRead,
  reviews,
  followers,
  following,
}: ProfileConnectionsProps) {
  const t = useTranslations("Profile");
  const format = useFormatter();
  const session = useSession();
  const [followedLocally, setFollowedLocally] = useState(false);
  const signedIn = session.status === "signedIn";
  const isSelf = signedIn && userId === viewerId;
  const followed = signedIn
    ? session.following.includes(userId)
    : followedLocally;
  const [status, setStatus] = useState("");
  const followerCount = followers + (followed ? 1 : 0);

  const counters = [
    [booksRead, t("booksReadCount", { count: booksRead })],
    [reviews, t("reviewsCount", { count: reviews })],
    [followerCount, t("followersCount", { count: followerCount })],
    [following, t("followingCount")],
  ] as const;

  function toggle() {
    if (signedIn) setFollowing(userId, !followed);
    else setFollowedLocally(!followed);
    setStatus(t(followed ? "unfollowed" : "followed", { name }));
  }

  return (
    <div className="flex w-full flex-col items-center gap-6 md:flex-row md:items-end md:justify-between">
      <dl
        aria-label={t("counters")}
        className="grid w-full max-w-md grid-cols-4 gap-2 md:w-auto md:max-w-none md:gap-8"
      >
        {counters.map(([value, label]) => (
          <div
            key={label}
            className="flex flex-col-reverse items-center md:items-start"
          >
            <dt className="text-xs text-muted-foreground">{label}</dt>
            <dd className="font-display text-2xl font-bold tracking-[-0.03em] tabular-nums">
              {format.number(value)}
            </dd>
          </div>
        ))}
      </dl>
      {!isSelf && (
        <div className="flex w-full max-w-md flex-col items-center md:w-auto md:items-end">
          <button
            type="button"
            onClick={toggle}
            className={cn(
              "inline-flex h-11 w-full items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold transition-colors md:w-auto md:min-w-36",
              followed
                ? "border border-border bg-card hover:bg-muted"
                : "bg-primary text-primary-foreground hover:opacity-90",
              focusRing,
            )}
          >
            {followed ? (
              <Check aria-hidden className="size-4" />
            ) : (
              <UserPlus aria-hidden className="size-4" />
            )}
            {followed ? t("following") : t("follow")}
            <span className="sr-only"> {name}</span>
          </button>
          <p role="status" className="sr-only">
            {status}
          </p>
        </div>
      )}
    </div>
  );
}
