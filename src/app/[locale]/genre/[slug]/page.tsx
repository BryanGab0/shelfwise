import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { BookGrid } from "@/components/listing/book-grid";
import { PageHeader } from "@/components/listing/page-header";
import { PageShell } from "@/components/listing/page-shell";
import { routing } from "@/i18n/routing";
import { container } from "@/lib/styles";
import { cn } from "@/lib/utils";
import {
  getBooksByGenre,
  getGenresWithBooks,
  sortByRating,
} from "@/server/queries";

/** The genre in the URL, if it has books. */
async function parseGenre(slug: string) {
  return (await getGenresWithBooks()).find((g) => g.genre === slug)?.genre;
}

export async function generateStaticParams() {
  const genres = await getGenresWithBooks();
  return routing.locales.flatMap((locale) =>
    genres.map(({ genre }) => ({ locale, slug: genre })),
  );
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/genre/[slug]">): Promise<Metadata> {
  const { locale, slug } = await params;
  const genre = await parseGenre(slug);
  if (!hasLocale(routing.locales, locale) || !genre) notFound();
  const t = await getTranslations({ locale });
  const name = t(`Genres.${genre}`);

  return {
    title: t("Browse.metaTitle", { title: name }),
    description: t("Browse.genreDescription", { genre: name }),
  };
}

export default async function GenrePage({
  params,
}: PageProps<"/[locale]/genre/[slug]">) {
  const { locale, slug } = await params;
  const genre = await parseGenre(slug);
  if (!hasLocale(routing.locales, locale) || !genre) notFound();
  setRequestLocale(locale);
  const [t, list] = await Promise.all([
    getTranslations(),
    getBooksByGenre(genre).then(sortByRating),
  ]);

  return (
    <PageShell>
      <PageHeader
        title={t(`Genres.${genre}`)}
        hint={t("Browse.genreHint", { count: list.length })}
        back={{ href: "/genres", label: t("Browse.allGenres") }}
      />
      <div className={cn(container, "pt-2")}>
        <BookGrid books={list} />
      </div>
    </PageShell>
  );
}
