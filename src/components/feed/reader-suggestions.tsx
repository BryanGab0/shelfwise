"use client";

import { Check, UserPlus } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import type { User } from "@data/users";
import { PlusBadge } from "@/components/plus-badge";
import { UserAvatar } from "@/components/user-avatar";
import { Link } from "@/i18n/navigation";
import { setFollowing } from "@/lib/session";
import { focusRing } from "@/lib/styles";
import { cn } from "@/lib/utils";

type ReaderSuggestionsProps = {
  /** Readers to show. The list is kept as given, so a followed reader stays in place. */
  readers: User[];
  following: string[];
  /** Two-column cards for the empty feed, or a compact list for the sidebar. */
  layout?: "grid" | "list";
  onFollow?: () => void;
};

/** Readers with a Follow toggle that updates the simulated session. */
export function ReaderSuggestions({
  readers,
  following,
  layout = "list",
  onFollow,
}: ReaderSuggestionsProps) {
  const tProfile = useTranslations("Profile");
  const t = useTranslations("Feed");
  const [status, setStatus] = useState("");

  function toggle(user: User, followed: boolean) {
    setFollowing(user.id, !followed);
    setStatus(
      tProfile(followed ? "unfollowed" : "followed", {
        name: user.displayName,
      }),
    );
    if (!followed) onFollow?.();
  }

  return (
    <>
      <ul
        className={cn(
          layout === "grid"
            ? "grid grid-cols-1 gap-3 sm:grid-cols-2"
            : "divide-y divide-border",
        )}
      >
        {readers.map((user) => {
          const followed = following.includes(user.id);
          return (
            <li
              key={user.id}
              className={cn(
                "flex items-center gap-3",
                layout === "grid"
                  ? "rounded-xl border border-border bg-card p-4"
                  : "py-3",
              )}
            >
              <UserAvatar
                user={user}
                className={layout === "grid" ? "size-12" : undefined}
              />
              <div className="min-w-0 flex-1">
                <p className="flex items-center gap-2">
                  <Link
                    href={`/u/${user.username}`}
                    className={cn(
                      "truncate rounded-sm font-semibold hover:underline",
                      focusRing,
                    )}
                  >
                    {user.displayName}
                  </Link>
                  {user.isPlus && <PlusBadge />}
                </p>
                <p className="truncate text-sm text-muted-foreground">
                  @{user.username}
                </p>
                <p className="text-xs text-muted-foreground">
                  {t("followers", { count: user.followers })}
                </p>
                {layout === "grid" && (
                  <p className="mt-1 line-clamp-2 text-sm">{user.bio}</p>
                )}
              </div>
              <button
                type="button"
                onClick={() => toggle(user, followed)}
                className={cn(
                  "inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full px-4 text-sm font-semibold transition-colors",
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
                {followed ? tProfile("following") : tProfile("follow")}
                <span className="sr-only"> {user.displayName}</span>
              </button>
            </li>
          );
        })}
      </ul>
      <p role="status" className="sr-only">
        {status}
      </p>
    </>
  );
}
