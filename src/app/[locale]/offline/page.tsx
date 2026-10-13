import type { Metadata } from "next";
import { WifiOff } from "lucide-react";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { RetryButton } from "@/components/retry-button";
import { StatusPage } from "@/components/status-page";
import { routing } from "@/i18n/routing";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/offline">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const t = await getTranslations({ locale, namespace: "Offline" });

  return { title: t("metaTitle") };
}

export default async function OfflinePage({
  params,
}: PageProps<"/[locale]/offline">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations("Offline");

  return (
    <main className="flex flex-1 flex-col">
      <StatusPage
        marker={<WifiOff className="size-20 md:size-32" strokeWidth={1.5} />}
        title={t("title")}
        body={t("body")}
      >
        <RetryButton label={t("retry")} />
      </StatusPage>
    </main>
  );
}
