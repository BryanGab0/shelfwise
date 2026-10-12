import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { ReadingRoomHome } from "@/components/prototype/reading-room-home";
import { routing } from "@/i18n/routing";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/prototype/3">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const t = await getTranslations({ locale, namespace: "Prototype" });

  return {
    title: t("metaTitle", { number: 3, name: t("readingRoom.name") }),
  };
}

export default async function Prototype3Page({
  params,
}: PageProps<"/[locale]/prototype/3">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  return <ReadingRoomHome />;
}
