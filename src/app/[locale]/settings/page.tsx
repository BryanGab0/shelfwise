import type { Metadata } from "next";
import { hasLocale, useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { use } from "react";
import { PageHeader } from "@/components/listing/page-header";
import { PageShell } from "@/components/listing/page-shell";
import { routing } from "@/i18n/routing";
import { container } from "@/lib/styles";
import { cn } from "@/lib/utils";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/settings">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const t = await getTranslations({ locale, namespace: "Settings" });

  return { title: t("metaTitle") };
}

/** Placeholder so the account menu link works in the prototype. */
export default function SettingsPage({
  params,
}: PageProps<"/[locale]/settings">) {
  const { locale } = use(params);
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = useTranslations("Settings");

  return (
    <PageShell>
      <PageHeader title={t("title")} hint={t("hint")} />
      <div className={cn(container, "pt-2")}>
        <p className="max-w-xl rounded-xl border border-dashed border-border p-6 text-sm text-muted-foreground">
          {t("placeholder")}
        </p>
      </div>
    </PageShell>
  );
}
