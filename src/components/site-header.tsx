import { getTranslations } from "next-intl/server";
import { viewerId } from "@data/users";
import { Link } from "@/i18n/navigation";
import { container, focusRing } from "@/lib/styles";
import { cn } from "@/lib/utils";
import { getUserById } from "@/server/queries";
import { AccountMenu } from "./account-menu";
import { SearchLink } from "./search-link";
import { SiteNav } from "./site-nav";
import { ThemeToggle } from "./theme-toggle";

export async function SiteHeader() {
  // The simulated session always belongs to the mock viewer.
  const [t, viewer] = await Promise.all([
    getTranslations(),
    getUserById(viewerId),
  ]);
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <div className={cn(container, "flex h-16 items-center gap-8")}>
        <Link
          href="/"
          aria-label={t("Common.home")}
          className={cn(
            "font-display text-[22px] font-extrabold tracking-[-0.04em]",
            focusRing,
          )}
        >
          {t("Common.brand")}
        </Link>
        <SiteNav />
        <div className="ml-auto flex items-center gap-1">
          <SearchLink />
          <ThemeToggle className="rounded-full hover:bg-muted" />
          <AccountMenu viewer={viewer} />
        </div>
      </div>
    </header>
  );
}
