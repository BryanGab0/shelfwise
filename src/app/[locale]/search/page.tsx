import type { Metadata } from "next";
import { hasLocale, useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { Suspense, use } from "react";
import { PageHeader } from "@/components/listing/page-header";
import { PageShell } from "@/components/listing/page-shell";
import { SearchView } from "@/components/search/search-view";
import { routing } from "@/i18n/routing";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/search">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const t = await getTranslations({ locale, namespace: "Search" });

  return { title: t("metaTitle"), description: t("metaDescription") };
}

export default function SearchPage({ params }: PageProps<"/[locale]/search">) {
  const { locale } = use(params);
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = useTranslations("Search");

  return (
    <PageShell>
      <PageHeader title={t("title")} hint={t("hint")} />
      <Suspense>
        <SearchView />
      </Suspense>
    </PageShell>
  );
}
