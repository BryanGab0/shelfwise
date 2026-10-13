import { useTranslations } from "next-intl";
import { moods, type Mood } from "@/types";
import { Link } from "@/i18n/navigation";
import { container, focusRing } from "@/lib/styles";
import { cn } from "@/lib/utils";
import { SectionHeading } from "./section-heading";

export type MoodCounts = Partial<Record<Mood, number>>;

/** Mood chips with their book counts; each links to its mood page. */
export function MoodChips({
  counts,
  current,
}: {
  counts: MoodCounts;
  current?: Mood;
}) {
  const t = useTranslations();

  return (
    <ul className="flex flex-wrap gap-2">
      {moods.map((mood) => (
        <li key={mood}>
          <Link
            href={`/mood/${mood}`}
            aria-current={mood === current ? "page" : undefined}
            className={cn(
              "inline-flex h-11 items-center gap-2 rounded-full border border-border px-5 font-medium hover:border-primary hover:bg-muted aria-[current=page]:border-primary aria-[current=page]:bg-primary aria-[current=page]:text-primary-foreground",
              focusRing,
            )}
          >
            {t(`Moods.${mood}`)}
            <span className="text-sm text-muted-foreground tabular-nums in-aria-[current=page]:text-primary-foreground/80">
              {counts[mood] ?? 0}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function MoodList({ counts }: { counts: MoodCounts }) {
  const t = useTranslations();

  return (
    <section
      id="moods"
      aria-labelledby="moods-heading"
      className={cn(container, "scroll-mt-20 pt-16 md:pt-24")}
    >
      <SectionHeading
        id="moods-heading"
        title={t("Home.byMood")}
        seeAllHref="/moods"
      />
      <MoodChips counts={counts} />
    </section>
  );
}
