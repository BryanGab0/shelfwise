import { Lock, Sparkles } from "lucide-react";
import { useFormatter, useTranslations } from "next-intl";
import { RatingHistogram } from "@/components/book/rating-histogram";
import { StarRating } from "@/components/star-rating";
import type { getReadingStats } from "@/lib/profile";
import { cn } from "@/lib/utils";

type ReadingStatsProps = {
  stats: ReturnType<typeof getReadingStats>;
  goal: { year: number; target: number };
};

const card = "rounded-xl border border-border bg-card p-4 md:p-5";

/** Free yearly stats: goal, books, pages, genres and ratings given. */
export function ReadingStats({ stats, goal }: ReadingStatsProps) {
  const t = useTranslations("Profile");
  const format = useFormatter();

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <GoalCard done={stats.booksRead} goal={goal} />
        <StatTile
          label={t("booksRead")}
          value={format.number(stats.booksRead)}
        />
        <StatTile
          label={t("pagesRead")}
          value={format.number(stats.pagesRead)}
        />
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <FavoriteGenres genres={stats.topGenres} />
        <RatingsGiven stats={stats} />
      </div>
      <PlusTeaser />
    </div>
  );
}

function StatTile({ label, value }: { label: string; value: string }) {
  return (
    <div className={cn(card, "flex flex-col justify-between gap-3")}>
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="font-display text-[44px] leading-none font-extrabold tracking-[-0.04em] tabular-nums">
        {value}
      </p>
    </div>
  );
}

function GoalCard({
  done,
  goal,
}: {
  done: number;
  goal: { year: number; target: number };
}) {
  const t = useTranslations("Profile");
  const format = useFormatter();
  const ratio = Math.min(done / goal.target, 1);

  return (
    <div className={cn(card, "col-span-2")}>
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="text-sm text-muted-foreground">
          {t("goal", { year: goal.year })}
        </h3>
        <p className="text-sm font-semibold tabular-nums">
          {format.number(ratio, { style: "percent" })}
        </p>
      </div>
      <p className="mt-3 font-display text-[44px] leading-none font-extrabold tracking-[-0.04em] tabular-nums">
        {format.number(done)}
        <span className="text-[28px] text-muted-foreground">
          {" / "}
          {format.number(goal.target)}
        </span>
      </p>
      <div
        role="progressbar"
        aria-label={t("goalLabel")}
        aria-valuemin={0}
        aria-valuemax={goal.target}
        aria-valuenow={Math.min(done, goal.target)}
        aria-valuetext={t("goalProgress", { done, target: goal.target })}
        className="mt-4 h-2.5 overflow-hidden rounded-full bg-muted"
      >
        <div
          className="h-full rounded-full bg-primary"
          style={{ width: `${ratio * 100}%` }}
        />
      </div>
      <p className="mt-2 text-xs text-muted-foreground">
        {t("goalLeft", { count: Math.max(goal.target - done, 0) })}
      </p>
    </div>
  );
}

function FavoriteGenres({
  genres,
}: {
  genres: ReadingStatsProps["stats"]["topGenres"];
}) {
  const t = useTranslations();
  const max = Math.max(...genres.map((g) => g.count), 1);

  return (
    <section aria-labelledby="genres-heading" className={card}>
      <h3 id="genres-heading" className="font-semibold">
        {t("Profile.favoriteGenres")}
      </h3>
      {genres.length === 0 ? (
        <p className="mt-4 text-sm text-muted-foreground">
          {t("Profile.noGenres")}
        </p>
      ) : (
        <ol className="mt-4 space-y-3">
          {genres.map(({ genre, count }) => (
            <li key={genre}>
              <div className="flex justify-between gap-4 text-sm">
                <span className="font-medium">{t(`Genres.${genre}`)}</span>
                <span className="text-muted-foreground tabular-nums">
                  {t("Common.bookCount", { count })}
                </span>
              </div>
              <div aria-hidden className="mt-1.5 h-2 rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-primary/80"
                  style={{ width: `${(count / max) * 100}%` }}
                />
              </div>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}

function RatingsGiven({ stats }: { stats: ReadingStatsProps["stats"] }) {
  const t = useTranslations("Profile");
  const format = useFormatter();

  return (
    <section aria-labelledby="ratings-given-heading" className={card}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 id="ratings-given-heading" className="font-semibold">
            {t("ratingsGiven")}
          </h3>
          <p className="mt-0.5 text-xs text-muted-foreground">
            {t("ratingsGivenCount", { count: stats.ratingsCount })}
          </p>
        </div>
        {stats.averageRating !== null && (
          <div className="text-right">
            <p className="text-xs text-muted-foreground">
              {t("averageRating")}
            </p>
            <StarRating
              value={stats.averageRating}
              className="mt-0.5 text-sm text-highlight"
              starClassName="size-3"
            />
          </div>
        )}
      </div>
      {stats.ratingsCount === 0 ? (
        <p className="mt-4 text-sm text-muted-foreground">{t("noRatings")}</p>
      ) : (
        <div className="mt-6">
          <RatingHistogram distribution={stats.ratingDistribution} />
          <div
            aria-hidden
            className="mt-1.5 flex justify-between text-[11px] text-muted-foreground tabular-nums"
          >
            <span>{format.number(0.5)}</span>
            <span>{format.number(5)}</span>
          </div>
        </div>
      )}
    </section>
  );
}

/** A quiet note about the Plus stats. It never hides or blocks free stats. */
function PlusTeaser() {
  const t = useTranslations("Profile");
  const features = ["speed", "diversity", "rereads", "ranges"] as const;

  return (
    <aside
      aria-labelledby="plus-stats-heading"
      className="flex flex-col gap-3 rounded-xl border border-dashed border-border px-4 py-4 md:flex-row md:items-center md:gap-6 md:px-5"
    >
      <div className="md:max-w-sm">
        <h3
          id="plus-stats-heading"
          className="flex flex-wrap items-center gap-2 text-sm font-semibold"
        >
          <Sparkles aria-hidden className="size-4 text-highlight" />
          {t("plusTitle")}
          <span className="rounded-full bg-muted px-2 py-0.5 text-[11px] font-semibold text-muted-foreground">
            {t("plusSoon")}
          </span>
        </h3>
        <p className="mt-1 text-xs text-muted-foreground">{t("plusBody")}</p>
      </div>
      <ul className="flex flex-wrap gap-2 md:ml-auto md:justify-end">
        {features.map((id) => (
          <li
            key={id}
            className="inline-flex h-8 items-center gap-1.5 rounded-full bg-muted/60 px-3 text-xs text-muted-foreground"
          >
            <Lock aria-hidden className="size-3" />
            {t(`plusFeatures.${id}`)}
          </li>
        ))}
      </ul>
    </aside>
  );
}
