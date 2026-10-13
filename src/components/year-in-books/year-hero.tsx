import { ChevronLeft } from "lucide-react";
import { useTranslations } from "next-intl";
import type { User } from "@data/users";
import { CoverWall } from "@/components/cover-wall";
import { UserAvatar } from "@/components/user-avatar";
import { Link } from "@/i18n/navigation";
import { container, focusRing } from "@/lib/styles";
import { cn } from "@/lib/utils";
import { firstName, type YearInBooks } from "@/lib/year-in-books";
import { SoFarSticker } from "./so-far-sticker";

type YearHeroProps = {
  user: User;
  recap: YearInBooks;
  /** Years with a recap, newest first. */
  years: number[];
};

/** Opening of the story: reader, year, intro and the year switcher. */
export function YearHero({ user, recap, years }: YearHeroProps) {
  const t = useTranslations("YearInBooks");
  const period = recap.isCurrentYear ? "current" : "past";
  const profileHref = `/u/${user.username}`;

  return (
    <section
      aria-labelledby="year-title"
      className="relative isolate overflow-hidden"
    >
      {recap.books.length > 0 && (
        <CoverWall
          books={recap.books.map(({ book }) => book)}
          className="top-1/2 left-[-10%] w-[180%] -translate-y-1/2 opacity-40 md:left-[30%] md:w-[110%] md:opacity-80"
        />
      )}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-b from-background/80 via-background/90 to-background md:bg-gradient-to-r md:from-background md:via-background/90 md:to-background/10"
      />
      <div className={cn(container, "pt-8 pb-12 md:pt-12 md:pb-20")}>
        <Link
          href={profileHref}
          className={cn(
            "inline-flex items-center gap-1 rounded-sm text-sm font-semibold text-primary hover:underline",
            focusRing,
          )}
        >
          <ChevronLeft aria-hidden className="size-4" />
          {t("back", { name: user.displayName })}
        </Link>
        <div className="mt-8 flex items-center gap-3 md:mt-12">
          <UserAvatar user={user} className="size-10 text-sm" />
          <p className="text-sm font-semibold tracking-[0.18em] text-highlight-text uppercase">
            {t("eyebrow")}
          </p>
        </div>
        <h1
          id="year-title"
          className="mt-4 max-w-[12ch] font-display text-[56px] leading-[0.9] font-extrabold tracking-[-0.045em] text-balance md:text-[96px]"
        >
          {t("title", { year: recap.year })}
          {recap.isCurrentYear && (
            <>
              {" "}
              <SoFarSticker
                label={t("soFar")}
                className="align-middle text-[22px] md:text-[32px]"
              />
            </>
          )}
        </h1>
        <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">
          {t("intro", { period, name: firstName(user) })}
        </p>
        {years.length > 1 && (
          <nav aria-label={t("years")} className="mt-8">
            <ul className="flex flex-wrap gap-2">
              {years.map((year) => {
                const active = year === recap.year;
                return (
                  <li key={year}>
                    <Link
                      href={`${profileHref}/year/${year}`}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "inline-flex h-10 items-center rounded-full px-4 text-sm font-semibold tabular-nums transition-colors",
                        active
                          ? "bg-primary text-primary-foreground"
                          : "border border-border bg-background/60 backdrop-blur hover:bg-muted",
                        focusRing,
                      )}
                    >
                      {year}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        )}
      </div>
    </section>
  );
}
