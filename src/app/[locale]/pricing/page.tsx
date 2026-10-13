import { CodeXml, HeartHandshake, MegaphoneOff } from "lucide-react";
import type { Metadata } from "next";
import { hasLocale, useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { use } from "react";
import { PageShell } from "@/components/listing/page-shell";
import { CompareTable } from "@/components/pricing/compare-table";
import { PlanCards } from "@/components/pricing/plan-cards";
import { PricingFaq } from "@/components/pricing/pricing-faq";
import { routing } from "@/i18n/routing";
import { container } from "@/lib/styles";
import { cn } from "@/lib/utils";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/pricing">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const t = await getTranslations({ locale, namespace: "Pricing" });

  return { title: t("metaTitle"), description: t("metaDescription") };
}

const promises = [
  { id: "noAds", Icon: MegaphoneOff },
  { id: "freeForever", Icon: HeartHandshake },
  { id: "openSource", Icon: CodeXml },
] as const;

const sectionTitle =
  "font-display text-[28px] leading-none font-extrabold tracking-[-0.03em] md:text-[44px]";

export default function PricingPage({
  params,
}: PageProps<"/[locale]/pricing">) {
  const { locale } = use(params);
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = useTranslations("Pricing");

  return (
    <PageShell>
      <header
        className={cn(container, "pt-10 pb-8 text-center md:pt-16 md:pb-12")}
      >
        <p className="text-sm font-semibold tracking-wide text-highlight-text uppercase">
          {t("eyebrow")}
        </p>
        <h1 className="mx-auto mt-3 max-w-3xl font-display text-[44px] leading-[0.95] font-extrabold tracking-[-0.035em] text-balance md:text-[72px]">
          {t("title")}
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-balance text-muted-foreground">
          {t("hint")}
        </p>
        <ul
          aria-label={t("promisesLabel")}
          className="mt-8 flex flex-wrap justify-center gap-2"
        >
          {promises.map(({ id, Icon }) => (
            <li
              key={id}
              className="inline-flex h-9 items-center gap-2 rounded-full border border-border px-4 text-sm font-medium"
            >
              <Icon aria-hidden className="size-4 text-highlight" />
              {t(`promises.${id}`)}
            </li>
          ))}
        </ul>
      </header>

      <section
        aria-label={t("plansLabel")}
        className={cn(container, "max-w-5xl")}
      >
        <PlanCards />
      </section>

      <section
        aria-labelledby="support-heading"
        className={cn(container, "mt-16 max-w-5xl md:mt-24")}
      >
        <div className="rounded-2xl border border-dashed border-border px-5 py-6 md:flex md:items-start md:gap-10 md:px-8 md:py-8">
          <h2
            id="support-heading"
            className={cn(sectionTitle, "md:w-72 md:shrink-0")}
          >
            {t("supportTitle")}
          </h2>
          <p className="mt-3 text-lg leading-relaxed text-muted-foreground md:mt-0">
            {t("supportBody")}
          </p>
        </div>
      </section>

      <section
        aria-labelledby="compare-heading"
        className={cn(container, "mt-16 max-w-5xl md:mt-24")}
      >
        <h2 id="compare-heading" className={sectionTitle}>
          {t("compareTitle")}
        </h2>
        <p className="mt-3 text-muted-foreground">{t("compareHint")}</p>
        <div className="mt-6 md:mt-8">
          <CompareTable />
        </div>
      </section>

      <section
        aria-labelledby="faq-heading"
        className={cn(container, "mt-16 max-w-5xl md:mt-24")}
      >
        <h2 id="faq-heading" className={sectionTitle}>
          {t("faqTitle")}
        </h2>
        <div className="mt-6 md:mt-8">
          <PricingFaq />
        </div>
      </section>
    </PageShell>
  );
}
