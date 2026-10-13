import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { AuthShell } from "@/components/auth/auth-shell";
import { OnboardingFlow } from "@/components/auth/onboarding-flow";
import { routing } from "@/i18n/routing";
import { getAllBooks } from "@/server/queries";
import { getCurrentYear } from "@/server/clock";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/onboarding">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const t = await getTranslations({ locale, namespace: "Onboarding" });

  return { title: t("metaTitle") };
}

export default async function Page({
  params,
}: PageProps<"/[locale]/onboarding">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  return (
    <AuthShell books={await getAllBooks()}>
      <OnboardingFlow year={await getCurrentYear()} />
    </AuthShell>
  );
}
