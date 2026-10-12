import { Search } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { container, focusRing } from "@/lib/styles";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "./theme-toggle";

export function SiteHeader() {
  const t = useTranslations();
  const links = [
    ["#trending", t("Nav.trending")],
    ["#top-rated", t("Nav.topRated")],
    ["#genres", t("Nav.genres")],
    ["#moods", t("Nav.moods")],
  ] as const;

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
        <nav aria-label={t("Nav.label")} className="hidden md:block">
          <ul className="flex gap-6 text-sm font-medium text-muted-foreground">
            {links.map(([href, label]) => (
              <li key={href}>
                <a
                  href={href}
                  className={cn("hover:text-foreground", focusRing)}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="ml-auto flex items-center gap-1">
          <button
            type="button"
            aria-label={t("Common.search")}
            className={cn(
              "inline-flex size-10 items-center justify-center rounded-full hover:bg-muted",
              focusRing,
            )}
          >
            <Search className="size-5" />
          </button>
          <ThemeToggle className="rounded-full hover:bg-muted" />
          <button
            type="button"
            className={cn(
              "ml-2 h-10 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground hover:opacity-90",
              focusRing,
            )}
          >
            {t("Common.signIn")}
          </button>
        </div>
      </div>
    </header>
  );
}
