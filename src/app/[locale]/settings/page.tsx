import { viewerEmail, viewerId } from "@data/users";
import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/listing/page-header";
import { PageShell } from "@/components/listing/page-shell";
import { SettingsView } from "@/components/settings/settings-view";
import { routing } from "@/i18n/routing";
import { container } from "@/lib/styles";
import { cn } from "@/lib/utils";
import { getUserById } from "@/server/queries";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/settings">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const t = await getTranslations({ locale, namespace: "Settings" });

  return { title: t("metaTitle") };
}

export default async function SettingsPage({
  params,
}: PageProps<"/[locale]/settings">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  // The simulated session always belongs to the mock viewer; its email stays
  // with the session until real sign-in exists.
  const [t, viewer] = await Promise.all([
    getTranslations("Settings"),
    getUserById(viewerId),
  ]);

  return (
    <PageShell>
      <PageHeader title={t("title")} hint={t("hint")} />
      <div className={cn(container, "pt-2")}>
        <SettingsView viewer={viewer} email={viewerEmail} />
      </div>
    </PageShell>
  );
}
