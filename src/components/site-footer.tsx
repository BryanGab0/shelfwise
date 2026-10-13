import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { browseLinks, licenseUrl } from "@/lib/nav";
import { container, focusRing } from "@/lib/styles";
import { cn } from "@/lib/utils";
import { getCurrentYear } from "@/server/clock";

export function SiteFooter() {
  const t = useTranslations();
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
              {browseLinks.map(({ href, key }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className={cn("hover:text-foreground", focusRing)}
                  >
                    {t(`Nav.${key}`)}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/pricing"
                  className={cn("hover:text-foreground", focusRing)}
                >
                  {t("Footer.pricing")}
                </Link>
              </li>
            </ul>
          </nav>
        </div>
        <div className="mt-10 flex items-center justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground">
          <Copyright />
          <ul className="flex items-center gap-5">
            <li>
              <Link
                href="/terms"
                className={cn("hover:text-foreground", focusRing)}
              >
                {t("Footer.terms")}
              </Link>
            </li>
            <li>
              <Link
                href="/privacy"
                className={cn("hover:text-foreground", focusRing)}
              >
                {t("Footer.privacy")}
              </Link>
            </li>
            <li>
              <a
                href={licenseUrl}
                aria-label={t("Footer.licenseLabel")}
                className={cn("hover:text-foreground", focusRing)}
              >
                {t("Footer.license")}
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

async function Copyright() {
  const t = await getTranslations("Footer");
  return <p>{t("copyright", { year: await getCurrentYear() })}</p>;
}
