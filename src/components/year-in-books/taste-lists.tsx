import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { focusRing } from "@/lib/styles";
import { cn } from "@/lib/utils";
import type { YearInBooks } from "@/lib/year-in-books";
import { panel } from "./styles";

type TasteListsProps = {
  genres: YearInBooks["topGenres"];
  moods: YearInBooks["topMoods"];
};

/** The most read genres and moods side by side. */
export function TasteLists({ genres, moods }: TasteListsProps) {
  const t = useTranslations();

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <RankedList
        id="top-genres"
        title={t("YearInBooks.topGenres")}
        items={genres.map(({ genre, count }) => ({
          key: genre,
          label: t(`Genres.${genre}`),
          href: `/genre/${genre}`,
          count,
        }))}
      />
      <RankedList
        id="top-moods"
        title={t("YearInBooks.topMoods")}
        items={moods.map(({ mood, count }) => ({
          key: mood,
          label: t(`Moods.${mood}`),
          href: `/mood/${mood}`,
          count,
        }))}
      />
    </div>
  );
}

type RankedItem = { key: string; label: string; href: string; count: number };

function RankedList({
  id,
  title,
  items,
}: {
  id: string;
  title: string;
  items: RankedItem[];
}) {
  const t = useTranslations("Common");
  const max = Math.max(...items.map((i) => i.count), 1);

  return (
    <section aria-labelledby={id} className={panel}>
      <h3 id={id} className="font-semibold">
        {title}
      </h3>
      <ol className="mt-5 space-y-4">
        {items.map(({ key, label, href, count }, i) => (
          <li key={key}>
            <div className="flex items-baseline justify-between gap-4">
              <Link
                href={href}
                className={cn(
                  "rounded-sm hover:underline",
                  i === 0
                    ? "font-display text-2xl font-bold tracking-[-0.02em]"
                    : "font-medium",
                  focusRing,
                )}
              >
                {label}
              </Link>
              <span className="shrink-0 text-sm text-muted-foreground tabular-nums">
                {t("bookCount", { count })}
              </span>
            </div>
            <div aria-hidden className="mt-1.5 h-2 rounded-full bg-muted">
              <div
                className={cn(
                  "h-full rounded-full",
                  i === 0 ? "bg-highlight" : "bg-primary/70",
                )}
                style={{ width: `${(count / max) * 100}%` }}
              />
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
