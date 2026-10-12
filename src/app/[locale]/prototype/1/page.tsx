import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { MarqueeHome } from "@/components/prototype/marquee-home";
import { routing } from "@/i18n/routing";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/prototype/1">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const t = await getTranslations({ locale, namespace: "Prototype" });

  return {
    title: t("metaTitle", { number: 1, name: t("marquee.name") }),
  };
}

export default async function Prototype1Page({
  params,
}: PageProps<"/[locale]/prototype/1">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  return <MarqueeHome />;
}
