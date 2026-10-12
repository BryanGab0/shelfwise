import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { ZineHome } from "@/components/prototype/zine-home";
import { routing } from "@/i18n/routing";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/prototype/2">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const t = await getTranslations({ locale, namespace: "Prototype" });

  return {
    title: t("metaTitle", { number: 2, name: t("zine.name") }),
  };
}

export default async function Prototype2Page({
  params,
}: PageProps<"/[locale]/prototype/2">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  return <ZineHome />;
}
