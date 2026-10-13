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
import { getTrendingBooks } from "@/lib/books";
import { container } from "@/lib/styles";
import { cn } from "@/lib/utils";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/trending">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const t = await getTranslations({ locale });

  return {
    title: t("Browse.metaTitle", { title: t("Home.trending") }),
    description: t("Browse.trendingDescription"),
  };
}

export default function TrendingPage({
  params,
}: PageProps<"/[locale]/trending">) {
  const { locale } = use(params);
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = useTranslations("Home");

  return (
    <PageShell>
      <PageHeader title={t("trending")} hint={t("trendingHint")} />
      <div className={cn(container, "pt-2")}>
        <BookGrid books={getTrendingBooks(books.length)} ranked />
      </div>
    </PageShell>
  );
}
