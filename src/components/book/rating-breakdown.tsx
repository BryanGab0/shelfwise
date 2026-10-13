import { useFormatter, useTranslations } from "next-intl";
import { type Book } from "@/types";
import { StarRating } from "@/components/star-rating";
import { RatingHistogram } from "./rating-histogram";

/** Average rating plus a half-star histogram, from 0.5 to 5 stars. */
export function RatingBreakdown({
  book,
  distribution,
}: {
  book: Book;
  distribution: { rating: number; count: number }[];
}) {
  const t = useTranslations("Book");
  const format = useFormatter();

  return (
    <section aria-labelledby="ratings-heading">
      <h2
        id="ratings-heading"
        className="font-display text-xl font-bold tracking-[-0.02em]"
      >
        {t("ratings")}
      </h2>
      <div className="mt-4 flex items-end gap-5">
        <div className="shrink-0">
          <p className="font-display text-5xl leading-none font-extrabold tracking-[-0.04em] tabular-nums">
            {format.number(book.averageRating, {
              minimumFractionDigits: 1,
              maximumFractionDigits: 1,
            })}
          </p>
          <StarRating
            value={book.averageRating}
            showValue={false}
            className="mt-2 text-highlight"
          />
          <p className="mt-1 text-xs text-muted-foreground">
            {t("ratingsCount", { count: book.ratingsCount })}
          </p>
        </div>
        <div className="min-w-0 flex-1">
          <RatingHistogram distribution={distribution} />
        </div>
      </div>
    </section>
  );
}
