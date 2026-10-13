import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PageHeader } from "@/components/listing/page-header";
import { PageShell } from "@/components/listing/page-shell";
import { SearchView } from "@/components/search/search-view";
import { routing } from "@/i18n/routing";
import { search } from "@/server/actions/search";
import { getGenresWithBooks, getTrendingBooks } from "@/server/queries";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/search">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const t = await getTranslations({ locale, namespace: "Search" });

  return { title: t("metaTitle"), description: t("metaDescription") };
}

export default async function SearchPage({
  params,
  searchParams,
}: PageProps<"/[locale]/search">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations("Search");

  return (
    <PageShell>
      <PageHeader title={t("title")} hint={t("hint")} />
      <Suspense>
        <SearchResults searchParams={searchParams} />
      </Suspense>
    </PageShell>
  );
}

/** Reads the query from the URL, so it renders per request. */
async function SearchResults({
  searchParams,
}: Pick<PageProps<"/[locale]/search">, "searchParams">) {
  const { q } = await searchParams;
  const [initial, genres, trending] = await Promise.all([
    search(typeof q === "string" ? q : ""),
    getGenresWithBooks(),
    getTrendingBooks(10),
  ]);

  return (
    <SearchView
      initial={initial}
      suggestions={{ genres: genres.map((g) => g.genre), trending }}
    />
  );
}
