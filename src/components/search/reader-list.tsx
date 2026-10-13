import { useFormatter, useTranslations } from "next-intl";
import type { User } from "@data/users";
import { PlusBadge } from "@/components/plus-badge";
import { UserAvatar } from "@/components/user-avatar";
import { Link } from "@/i18n/navigation";
import { focusRing } from "@/lib/styles";
import { cn } from "@/lib/utils";

/** Readers matching a search; each card links to the public profile. */
export function ReaderList({ users }: { users: User[] }) {
  const t = useTranslations("Profile");
  const format = useFormatter();

  return (
    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {users.map((user) => (
        <li key={user.id}>
          <Link
            href={`/u/${user.username}`}
            className={cn(
              "flex items-center gap-3 rounded-xl border border-border bg-card p-4 hover:border-primary",
              focusRing,
            )}
          >
            <UserAvatar user={user} className="size-12" />
            <span className="min-w-0">
              <span className="flex items-center gap-2">
                <span className="truncate font-semibold">
                  {user.displayName}
                </span>
                {user.isPlus && <PlusBadge link={false} />}
              </span>
              <span className="block truncate text-sm text-muted-foreground">
                @{user.username}
              </span>
              <span className="block text-xs text-muted-foreground">
                {format.number(user.followers)}{" "}
                {t("followersCount", { count: user.followers })}
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
