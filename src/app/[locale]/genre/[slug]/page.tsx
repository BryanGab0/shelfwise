import type { Metadata } from "next";
import { hasLocale, useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { use } from "react";
import { BookGrid } from "@/components/listing/book-grid";
import { PageHeader } from "@/components/listing/page-header";
import { PageShell } from "@/components/listing/page-shell";
import { routing } from "@/i18n/routing";
import { getBooksByGenre, getGenresWithBooks, sortByRating } from "@/lib/books";
import { container } from "@/lib/styles";
import { cn } from "@/lib/utils";

function parseGenre(slug: string) {
  return getGenresWithBooks().find((g) => g.genre === slug)?.genre;
}

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    getGenresWithBooks().map(({ genre }) => ({ locale, slug: genre })),
  );
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/genre/[slug]">): Promise<Metadata> {
  const { locale, slug } = await params;
  const genre = parseGenre(slug);
  if (!hasLocale(routing.locales, locale) || !genre) notFound();
  const t = await getTranslations({ locale });
  const name = t(`Genres.${genre}`);

  return {
    title: t("Browse.metaTitle", { title: name }),
    description: t("Browse.genreDescription", { genre: name }),
  };
}

export default function GenrePage({
  params,
}: PageProps<"/[locale]/genre/[slug]">) {
  const { locale, slug } = use(params);
  const genre = parseGenre(slug);
  if (!hasLocale(routing.locales, locale) || !genre) notFound();
  setRequestLocale(locale);
  const t = useTranslations();
  const list = sortByRating(getBooksByGenre(genre));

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
