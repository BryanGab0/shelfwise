import { books } from "@data/books";
import { hasLocale, useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { use } from "react";
import { BookRail } from "@/components/home/book-rail";
import { GenreGrid } from "@/components/home/genre-grid";
import { Hero } from "@/components/home/hero";
import { MoodList } from "@/components/home/mood-list";
import { SignUpBand } from "@/components/home/sign-up-band";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { routing } from "@/i18n/routing";
import { getTopRatedBooks, getTrendingBooks } from "@/lib/books";

export default function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = use(params);
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = useTranslations("Home");

  return (
    <>
      <SiteHeader />
      <main>
        <Hero books={books} />
        <BookRail
          id="trending"
          title={t("trending")}
          hint={t("trendingHint")}
          books={getTrendingBooks(10)}
          ranked
          seeAllHref="/trending"
        />
        <BookRail
          id="top-rated"
          title={t("topRated")}
          hint={t("topRatedHint")}
          books={getTopRatedBooks(10)}
          seeAllHref="/top-rated"
        />
        <GenreGrid />
        <MoodList />
        <SignUpBand />
      </main>
      <SiteFooter />
    </>
  );
}
