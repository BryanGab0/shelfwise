import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { container, focusRing } from "@/lib/styles";
import { cn } from "@/lib/utils";
import { SearchLink } from "./search-link";
import { SiteNav } from "./site-nav";
import { ThemeToggle } from "./theme-toggle";

export function SiteHeader() {
  const t = useTranslations();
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
          <Link
            href="/sign-in"
            className={cn(
              "ml-2 inline-flex h-10 items-center rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground hover:opacity-90",
              focusRing,
            )}
          >
            {t("Common.signIn")}
          </Link>
        </div>
      </div>
    </header>
  );
}
