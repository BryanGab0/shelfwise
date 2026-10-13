import type { Metadata } from "next";
import { hasLocale, useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { use } from "react";
import { GenreList } from "@/components/home/genre-grid";
import { PageHeader } from "@/components/listing/page-header";
import { PageShell } from "@/components/listing/page-shell";
import { routing } from "@/i18n/routing";
import { getGenresWithBooks } from "@/lib/books";
import { container } from "@/lib/styles";
import { cn } from "@/lib/utils";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/genres">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const t = await getTranslations({ locale, namespace: "Browse" });

  return {
    title: t("metaTitle", { title: t("genresTitle") }),
    description: t("genresHint"),
  };
}

export default function GenresPage({ params }: PageProps<"/[locale]/genres">) {
  const { locale } = use(params);
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = useTranslations("Browse");

  return (
    <PageShell>
      <PageHeader title={t("genresTitle")} hint={t("genresHint")} />
      <div className={cn(container, "pt-2")}>
        <GenreList genres={getGenresWithBooks()} />
      </div>
    </PageShell>
  );
}
