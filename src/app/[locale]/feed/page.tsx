import type { Metadata } from "next";
import { hasLocale, useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { viewerId } from "@data/users";
import { use } from "react";
import { FeedView } from "@/components/feed/feed-view";
import { PageHeader } from "@/components/listing/page-header";
import { PageShell } from "@/components/listing/page-shell";
import { routing } from "@/i18n/routing";
import { container } from "@/lib/styles";
import { cn } from "@/lib/utils";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/feed">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const t = await getTranslations({ locale, namespace: "Feed" });

  return { title: t("metaTitle"), description: t("metaDescription") };
}

export default function FeedPage({ params }: PageProps<"/[locale]/feed">) {
  const { locale } = use(params);
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = useTranslations("Feed");

  return (
    <PageShell>
      <PageHeader title={t("title")} hint={t("hint")} />
      <div className={cn(container, "pt-2")}>
        <FeedView viewerId={viewerId} />
      </div>
    </PageShell>
  );
}
