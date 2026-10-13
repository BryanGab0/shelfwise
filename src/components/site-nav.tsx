"use client";

import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { browseLinks } from "@/lib/nav";
import { focusRing } from "@/lib/styles";
import { cn } from "@/lib/utils";

/** Header navigation; marks the section of the current page. */
export function SiteNav() {
  const t = useTranslations("Nav");
  const pathname = usePathname();

  return (
    <nav aria-label={t("label")} className="hidden md:block">
      <ul className="flex gap-6 text-sm font-medium text-muted-foreground">
        {browseLinks.map(({ href, key }) => {
          // "/genres" owns "/genre/x" too, "/moods" owns "/mood/x".
          const section = href.replace(/s$/, "");
          const active =
            pathname === href ||
            (href.endsWith("s") && pathname.startsWith(`${section}/`));
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "hover:text-foreground aria-[current=page]:text-foreground",
                  focusRing,
                )}
              >
                {t(key)}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
