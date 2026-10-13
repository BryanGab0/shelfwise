import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { moods } from "@/types";
import { MoodChips } from "@/components/home/mood-list";
import { BookGrid } from "@/components/listing/book-grid";
import { PageHeader } from "@/components/listing/page-header";
import { PageShell } from "@/components/listing/page-shell";
import { routing } from "@/i18n/routing";
import { container } from "@/lib/styles";
import { cn } from "@/lib/utils";
import { getBooksByMood, getMoodCounts, sortByRating } from "@/server/queries";

function parseMood(slug: string) {
  return moods.find((m) => m === slug);
}

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    moods.map((mood) => ({ locale, slug: mood })),
  );
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/mood/[slug]">): Promise<Metadata> {
  const { locale, slug } = await params;
  const mood = parseMood(slug);
  if (!hasLocale(routing.locales, locale) || !mood) notFound();
  const t = await getTranslations({ locale });
  const name = t(`Moods.${mood}`);

  return {
    title: t("Browse.metaTitle", { title: name }),
    description: t("Browse.moodDescription", { mood: name }),
  };
}

export default async function MoodPage({
  params,
}: PageProps<"/[locale]/mood/[slug]">) {
  const { locale, slug } = await params;
  const mood = parseMood(slug);
  if (!hasLocale(routing.locales, locale) || !mood) notFound();
  setRequestLocale(locale);
  const [t, counts, list] = await Promise.all([
    getTranslations(),
    getMoodCounts(),
    getBooksByMood(mood).then(sortByRating),
  ]);

  return (
    <PageShell>
      <PageHeader
        title={t(`Moods.${mood}`)}
        hint={t("Browse.moodHint", {
          count: list.length,
          mood: t(`Moods.${mood}`).toLowerCase(),
        })}
        back={{ href: "/moods", label: t("Browse.allMoods") }}
      />
      <div className={cn(container, "pt-2")}>
        <BookGrid books={list} />
      </div>
      <section
        aria-labelledby="other-moods-heading"
        className={cn(container, "pt-16 md:pt-24")}
      >
        <h2
          id="other-moods-heading"
          className="mb-6 font-display text-[28px] leading-tight font-bold tracking-[-0.025em] md:text-[34px]"
        >
          {t("Browse.otherMoods")}
        </h2>
        <MoodChips counts={counts} current={mood} />
      </section>
    </PageShell>
  );
}
