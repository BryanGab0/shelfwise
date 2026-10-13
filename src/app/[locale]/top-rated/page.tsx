import type { Metadata } from "next";
import { hasLocale, useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { use } from "react";
import { books } from "@data/books";
import { BookGrid } from "@/components/listing/book-grid";
import { PageHeader } from "@/components/listing/page-header";
import { PageShell } from "@/components/listing/page-shell";
import { routing } from "@/i18n/routing";
import { getTopRatedBooks } from "@/lib/books";
import { container } from "@/lib/styles";
import { cn } from "@/lib/utils";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/top-rated">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const t = await getTranslations({ locale });

  return {
    title: t("Browse.metaTitle", { title: t("Home.topRated") }),
    description: t("Browse.topRatedDescription"),
  };
}

export default function TopRatedPage({
  params,
}: PageProps<"/[locale]/top-rated">) {
  const { locale } = use(params);
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = useTranslations("Home");

  return (
    <PageShell>
      <PageHeader title={t("topRated")} hint={t("topRatedHint")} />
      <div className={cn(container, "pt-2")}>
        <BookGrid books={getTopRatedBooks(books.length)} />
      </div>
    </PageShell>
  );
}
