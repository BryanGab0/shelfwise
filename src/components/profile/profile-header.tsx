import type { CSSProperties } from "react";
import { type User } from "@/types";
import { PlusBadge } from "@/components/plus-badge";
import { UserAvatar } from "@/components/user-avatar";
import { container } from "@/lib/styles";
import { cn } from "@/lib/utils";
import { ProfileConnections } from "./profile-connections";

type ProfileHeaderProps = {
  user: User;
  booksRead: number;
  reviews: number;
  viewerId: string;
};

/** Avatar, name, bio, counters and the Follow button. */
export function ProfileHeader({
  user,
  booksRead,
  reviews,
  viewerId,
}: ProfileHeaderProps) {
  return (
    <section aria-labelledby="profile-name">
      {/* Soft light in the reader's color, like the book page cover glow. */}
      <div
        aria-hidden
        className="cover-glow pointer-events-none absolute inset-x-0 top-0 -z-10 h-[720px]"
        style={{ "--glow": user.avatarColor } as CSSProperties}
      />
      <div
        className={cn(
          container,
          "flex flex-col items-center gap-6 pt-10 text-center md:flex-row md:items-start md:gap-10 md:pt-16 md:text-left",
        )}
      >
        <UserAvatar
          user={user}
          className="size-28 text-4xl tracking-tight ring-4 ring-background md:size-36 md:text-5xl"
        />
        <div className="flex w-full min-w-0 flex-col items-center md:items-start">
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 md:justify-start">
            <h1
              id="profile-name"
              className="font-display text-[40px] leading-[0.95] font-extrabold tracking-[-0.035em] text-balance md:text-[56px]"
            >
              {user.displayName}
            </h1>
            {user.isPlus && <PlusBadge />}
          </div>
          <p className="mt-2 text-muted-foreground">@{user.username}</p>
          <p className="mt-4 max-w-[60ch] text-balance md:text-lg">
            {user.bio}
          </p>
          <div className="mt-7 w-full">
            <ProfileConnections
              userId={user.id}
              viewerId={viewerId}
              name={user.displayName}
              booksRead={booksRead}
              reviews={reviews}
              followers={user.followers}
              following={user.following}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
