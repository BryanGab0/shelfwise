import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { moods } from "@/types";
import { BookRail } from "@/components/home/book-rail";
import { MoodChips } from "@/components/home/mood-list";
import { PageHeader } from "@/components/listing/page-header";
import { PageShell } from "@/components/listing/page-shell";
import { routing } from "@/i18n/routing";
import { container } from "@/lib/styles";
import { cn } from "@/lib/utils";
import { getBooksByMood, getMoodCounts, sortByRating } from "@/server/queries";

/** Books previewed in each mood rail; the mood page lists them all. */
const PREVIEW_COUNT = 10;

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/moods">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const t = await getTranslations({ locale, namespace: "Browse" });

  return {
    title: t("metaTitle", { title: t("moodsTitle") }),
    description: t("moodsHint"),
  };
}

export default async function MoodsPage({
  params,
}: PageProps<"/[locale]/moods">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const [t, counts, lists] = await Promise.all([
    getTranslations(),
    getMoodCounts(),
    Promise.all(moods.map((mood) => getBooksByMood(mood).then(sortByRating))),
  ]);

  return (
    <PageShell>
      <PageHeader title={t("Browse.moodsTitle")} hint={t("Browse.moodsHint")} />
      <div className={cn(container, "pt-2")}>
        <MoodChips counts={counts} />
      </div>
      {moods.map((mood, i) => {
        const list = lists[i];
        return (
          <BookRail
            key={mood}
            id={`mood-${mood}`}
            title={t(`Moods.${mood}`)}
            hint={t("Common.bookCount", { count: list.length })}
            books={list.slice(0, PREVIEW_COUNT)}
            seeAllHref={`/mood/${mood}`}
          />
        );
      })}
    </PageShell>
  );
}
