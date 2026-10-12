import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { container, focusRing } from "@/lib/styles";
import { cn } from "@/lib/utils";

const LICENSE_URL = "https://github.com/BryanGab0/shelfwise/blob/main/LICENSE";

export function SiteFooter() {
  const t = useTranslations();
  const links = [
    ["#trending", t("Nav.trending")],
    ["#top-rated", t("Nav.topRated")],
    ["#genres", t("Nav.genres")],
    ["#moods", t("Nav.moods")],
  ] as const;

  return (
    <footer className="mt-24 border-t border-border">
      <div className={cn(container, "py-12")}>
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <Link
              href="/"
              aria-label={t("Common.home")}
              className={cn(
                "font-display text-xl font-extrabold tracking-[-0.04em]",
                focusRing,
              )}
            >
              {t("Common.brand")}
            </Link>
            <p className="mt-3 text-sm text-muted-foreground">
              {t("Footer.tagline")}
            </p>
          </div>
          <nav aria-label={t("Footer.navLabel")}>
            <ul className="flex flex-wrap gap-x-7 gap-y-3 text-sm text-muted-foreground">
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
        </div>
        <div className="mt-10 flex items-center justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground">
          <p>{t("Footer.copyright", { year: new Date().getFullYear() })}</p>
          <a
            href={LICENSE_URL}
            aria-label={t("Footer.licenseLabel")}
            className={cn("hover:text-foreground", focusRing)}
          >
            {t("Footer.license")}
          </a>
        </div>
      </div>
    </footer>
  );
}
