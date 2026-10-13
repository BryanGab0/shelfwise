"use client";

import { Menu } from "@base-ui/react/menu";
import { LogOut, Rss, Settings, UserRound } from "lucide-react";
import { useTranslations } from "next-intl";
import { getUser, viewerId } from "@data/users";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { UserAvatar } from "@/components/user-avatar";
import { Link, useRouter } from "@/i18n/navigation";
import { signOut, useSession } from "@/lib/session";
import { focusRing } from "@/lib/styles";
import { cn } from "@/lib/utils";

const itemClass = "gap-2.5 px-2.5 py-2 text-sm font-medium";

/** "Sign in" for visitors; the avatar with the account menu once signed in. */
export function AccountMenu() {
  const t = useTranslations();
  const router = useRouter();
  const session = useSession();
  const viewer = getUser(viewerId);

  // Keeps the header from jumping while the stored session is read.
  if (session.status === "loading") {
    return <span aria-hidden className="ml-2 size-10" />;
  }

  if (session.status === "signedOut" || !viewer) {
    return (
      <Link
        href="/sign-in"
        className={cn(
          "ml-2 inline-flex h-10 items-center rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground hover:opacity-90",
          focusRing,
        )}
      >
        {t("Common.signIn")}
      </Link>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={t("Account.menu")}
        className={cn(
          "ml-2 inline-flex size-10 items-center justify-center rounded-full hover:ring-2 hover:ring-border data-popup-open:ring-2 data-popup-open:ring-primary",
          focusRing,
        )}
      >
        <UserAvatar user={viewer} className="size-9" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" sideOffset={8} className="w-60 p-1.5">
        <div className="flex items-center gap-3 px-2.5 py-2">
          <UserAvatar user={viewer} className="size-9" />
          <div className="min-w-0">
            <p className="text-xs text-muted-foreground">
              {t("Account.signedInAs")}
            </p>
            <p className="truncate text-sm font-semibold">
              {viewer.displayName}
            </p>
          </div>
        </div>
        <DropdownMenuSeparator />
        <Menu.LinkItem render={<Link href="/feed" />} className={menuLinkClass}>
          <Rss aria-hidden className="size-4" />
          {t("Account.feed")}
        </Menu.LinkItem>
        <Menu.LinkItem
          render={<Link href={`/u/${viewer.username}`} />}
          className={menuLinkClass}
        >
          <UserRound aria-hidden className="size-4" />
          {t("Account.profile")}
        </Menu.LinkItem>
        <Menu.LinkItem
          render={<Link href="/settings" />}
          className={menuLinkClass}
        >
          <Settings aria-hidden className="size-4" />
          {t("Account.settings")}
        </Menu.LinkItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          className={itemClass}
          onClick={() => {
            signOut();
            router.push("/");
          }}
        >
          <LogOut aria-hidden />
          {t("Account.signOut")}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

const menuLinkClass = cn(
  itemClass,
  "flex cursor-pointer items-center rounded-md outline-hidden select-none data-highlighted:bg-accent data-highlighted:text-accent-foreground",
);
