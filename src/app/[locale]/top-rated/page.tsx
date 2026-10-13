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
import { getBookCount, getTopRatedBooks } from "@/server/queries";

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

export default async function TopRatedPage({
  params,
}: PageProps<"/[locale]/top-rated">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const [t, books] = await Promise.all([
    getTranslations("Home"),
    getBookCount().then((count) => getTopRatedBooks(count)),
  ]);

  return (
    <PageShell>
      <PageHeader title={t("topRated")} hint={t("topRatedHint")} />
      <div className={cn(container, "pt-2")}>
        <BookGrid books={books} />
      </div>
    </PageShell>
  );
}
