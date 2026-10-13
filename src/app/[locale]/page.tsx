import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { BookRail } from "@/components/home/book-rail";
import { GenreGrid } from "@/components/home/genre-grid";
import { Hero } from "@/components/home/hero";
import { MoodList } from "@/components/home/mood-list";
import { SignUpBand } from "@/components/home/sign-up-band";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { routing } from "@/i18n/routing";
import {
  getAllBooks,
  getGenresWithBooks,
  getMoodCounts,
  getTopRatedBooks,
  getTrendingBooks,
} from "@/server/queries";

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const [t, books, trending, topRated, genres, moodCounts] = await Promise.all([
    getTranslations("Home"),
    getAllBooks(),
    getTrendingBooks(10),
    getTopRatedBooks(10),
    getGenresWithBooks(),
    getMoodCounts(),
  ]);

  return (
    <>
      <SiteHeader />
      <main>
        <Hero books={books} />
        <BookRail
          id="trending"
          title={t("trending")}
          hint={t("trendingHint")}
          books={trending}
          ranked
          seeAllHref="/trending"
        />
        <BookRail
          id="top-rated"
          title={t("topRated")}
          hint={t("topRatedHint")}
          books={topRated}
          seeAllHref="/top-rated"
        />
        <GenreGrid genres={genres} />
        <MoodList counts={moodCounts} />
        <SignUpBand />
      </main>
      <SiteFooter />
    </>
  );
}
