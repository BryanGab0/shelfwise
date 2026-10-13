import type { Metadata } from "next";
import { hasLocale, useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { use } from "react";
import { getUserByUsername, users } from "@data/users";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { PlusTeaser } from "@/components/plus-teaser";
import { Chapter } from "@/components/year-in-books/chapter";
import { CoverGallery } from "@/components/year-in-books/cover-gallery";
import { EmptyYear } from "@/components/year-in-books/empty-year";
import { GoalProgress } from "@/components/year-in-books/goal-progress";
import { Highlights } from "@/components/year-in-books/highlights";
import { MonthChart } from "@/components/year-in-books/month-chart";
import { ShareCards } from "@/components/year-in-books/share-cards";
import { Spotlight } from "@/components/year-in-books/spotlight";
import { TasteLists } from "@/components/year-in-books/taste-lists";
import { Totals } from "@/components/year-in-books/totals";
import { YearHero } from "@/components/year-in-books/year-hero";
import { routing } from "@/i18n/routing";
import { getUserShelves } from "@/lib/profile";
import { container } from "@/lib/styles";
import { firstName, getRecapYears, getYearInBooks } from "@/lib/year-in-books";

const plusFeatures = ["speed", "pace", "diversity", "compare"] as const;

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    users.flatMap((user) =>
      getRecapYears(getUserShelves(user.id).read).map((year) => ({
        locale,
        username: user.username,
        year: String(year),
      })),
    ),
  );
}

/** The reader and year from the URL, or a 404 when there is no recap. */
function resolve(locale: string, username: string, year: string) {
  const user = getUserByUsername(decodeURIComponent(username));
  if (!hasLocale(routing.locales, locale) || !user) notFound();
  const read = getUserShelves(user.id).read;
  const years = getRecapYears(read);
  const yearNumber = Number(year);
  if (!/^\d{4}$/.test(year) || !years.includes(yearNumber)) notFound();
  return { locale, user, years, recap: getYearInBooks(user, read, yearNumber) };
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/u/[username]/year/[year]">): Promise<Metadata> {
  const { username, year, ...rest } = await params;
  const { locale, user } = resolve(rest.locale, username, year);
  const t = await getTranslations({ locale, namespace: "YearInBooks" });

  return {
    title: t("metaTitle", { name: user.displayName, year }),
    description: t("metaDescription", { name: user.displayName, year }),
  };
}

export default function YearInBooksPage({
  params,
}: PageProps<"/[locale]/u/[username]/year/[year]">) {
  const p = use(params);
  const { locale, user, years, recap } = resolve(p.locale, p.username, p.year);
  setRequestLocale(locale);
  const t = useTranslations("YearInBooks");
  const name = firstName(user);
  const period = recap.isCurrentYear ? "current" : "past";
  // A single book gets its own spotlight chapter right after the totals.
  const spotlight = recap.booksRead === 1;
  const offset = spotlight ? 1 : 0;

  return (
    <>
      <SiteHeader />
      <main className="relative isolate">
        <YearHero user={user} recap={recap} years={years} />
        {recap.booksRead === 0 ? (
          <EmptyYear user={user} recap={recap} />
        ) : (
          <>
            <Chapter
              id="totals"
              number={1}
              title={t("totalsTitle", { period, name, year: recap.year })}
            >
              <Totals recap={recap} />
              {recap.goal && (
                <GoalProgress
                  done={recap.booksRead}
                  goal={recap.goal}
                  current={recap.isCurrentYear}
                />
              )}
            </Chapter>
            {spotlight && (
              <Chapter
                id="spotlight"
                number={2}
                title={t("spotlightTitle", { period, year: recap.year })}
              >
                <Spotlight item={recap.books[0]} />
              </Chapter>
            )}
            <Chapter
              id="months"
              number={2 + offset}
              title={t("monthsTitle")}
              hint={t("monthsHint", { period })}
            >
              <MonthChart months={recap.months} year={recap.year} />
            </Chapter>
            <Chapter
              id="taste"
              number={3 + offset}
              title={t("tasteTitle")}
              hint={t("tasteHint", { name })}
            >
              <TasteLists genres={recap.topGenres} moods={recap.topMoods} />
            </Chapter>
            <Chapter
              id="highlights"
              number={4 + offset}
              title={t("highlightsTitle")}
            >
              <Highlights recap={recap} />
            </Chapter>
            <Chapter
              id="covers"
              number={5 + offset}
              title={t("coversTitle", { period, year: recap.year })}
              hint={t("coversHint", { count: recap.booksRead })}
            >
              <CoverGallery books={recap.books} />
            </Chapter>
            <Chapter
              id="share"
              number={6 + offset}
              title={t("shareTitle")}
              hint={t("shareHint")}
            >
              <ShareCards user={user} recap={recap} />
            </Chapter>
          </>
        )}
        <div className={`${container} pt-16 md:pt-24`}>
          <PlusTeaser
            id="plus-recap-heading"
            title={t("plusTitle")}
            body={t("plusBody")}
            soon={t("plusSoon")}
            features={plusFeatures.map((id) => t(`plusFeatures.${id}`))}
          />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
