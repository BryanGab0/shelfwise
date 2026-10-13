import { BookOpenText, Star, Trophy } from "lucide-react";
import { useFormatter, useTranslations } from "next-intl";
import type { CSSProperties, ReactNode } from "react";
import { BookCover } from "@/components/book-cover";
import { StarRating } from "@/components/star-rating";
import { Link } from "@/i18n/navigation";
import type { ShelvedBook } from "@/lib/profile";
import { focusRing } from "@/lib/styles";
import { cn } from "@/lib/utils";
import type { YearInBooks } from "@/lib/year-in-books";
import { bigNumber, panel } from "./styles";

/** Highest rated book, longest book and the average rating given. */
export function Highlights({ recap }: { recap: YearInBooks }) {
  const t = useTranslations("YearInBooks");
  const format = useFormatter();
  const [best, ...ties] = recap.topRated;

  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <HighlightPanel
        id="highest-rated"
        icon={<Trophy aria-hidden className="size-4 text-highlight" />}
        title={t("highestRated")}
      >
        {best ? (
          <>
            <FeaturedBook item={best}>
              <StarRating
                value={best.entry.rating!}
                className="mt-2 text-sm text-highlight"
                starClassName="size-4"
              />
            </FeaturedBook>
            {ties.length > 0 && (
              <div className="mt-5 border-t border-border pt-4">
                <p className="text-xs text-muted-foreground">
                  {t("alsoRated", {
                    rating: format.number(best.entry.rating!, {
                      minimumFractionDigits: 1,
                    }),
                  })}
                </p>
                <ul className="mt-2 flex gap-2">
                  {ties.slice(0, 4).map(({ book }) => (
                    <li key={book.id} className="w-11">
                      <Link
                        href={`/book/${book.slug}`}
                        className={cn("group block rounded-[3px]", focusRing)}
                      >
                        <BookCover
                          book={book}
                          className="rounded-[3px] ring-1 ring-foreground/10 transition-transform motion-safe:group-hover:-translate-y-0.5"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </>
        ) : (
          <p className="text-sm text-muted-foreground">{t("noRatings")}</p>
        )}
      </HighlightPanel>
      {recap.longest && (
        <HighlightPanel
          id="longest"
          icon={<BookOpenText aria-hidden className="size-4 text-highlight" />}
          title={t("longest")}
        >
          <FeaturedBook item={recap.longest}>
            <p className="mt-2 text-sm font-semibold tabular-nums">
              {t("pageCount", { count: recap.longest.book.pageCount })}
            </p>
          </FeaturedBook>
        </HighlightPanel>
      )}
      <HighlightPanel
        id="average-given"
        icon={<Star aria-hidden className="size-4 text-highlight" />}
        title={t("averageGiven")}
      >
        {recap.averageRating === null ? (
          <p className="text-sm text-muted-foreground">{t("noRatings")}</p>
        ) : (
          <>
            <p
              className={cn(
                bigNumber,
                "text-[72px] text-highlight md:text-[88px]",
              )}
            >
              {format.number(recap.averageRating, {
                minimumFractionDigits: 1,
                maximumFractionDigits: 1,
              })}
            </p>
            <StarRating
              value={recap.averageRating}
              showValue={false}
              className="mt-3 text-highlight"
              starClassName="size-5"
            />
            <p className="mt-2 text-sm text-muted-foreground">
              {t("ratingsCount", { count: recap.ratingsCount })}
            </p>
          </>
        )}
      </HighlightPanel>
    </div>
  );
}

function HighlightPanel({
  id,
  icon,
  title,
  children,
}: {
  id: string;
  icon: ReactNode;
  title: string;
  children: ReactNode;
}) {
  return (
    <section aria-labelledby={id} className={cn(panel, "flex flex-col")}>
      <h3
        id={id}
        className="mb-4 flex items-center gap-2 text-sm font-semibold"
      >
        {icon}
        {title}
      </h3>
      {children}
    </section>
  );
}

/** Cover beside title and author, with a detail line under them. */
function FeaturedBook({
  item: { book },
  children,
}: {
  item: ShelvedBook;
  children: ReactNode;
}) {
  return (
    <div className="group relative flex gap-4">
      <BookCover
        book={book}
        className="w-24 shrink-0 rounded-md shadow-[0_18px_36px_-18px_var(--glow)] transition-transform motion-safe:group-hover:-translate-y-0.5"
        style={{ "--glow": book.cover.background } as CSSProperties}
      />
      <div className="min-w-0">
        <p className="font-display text-xl leading-tight font-bold tracking-[-0.02em] text-balance">
          <Link
            href={`/book/${book.slug}`}
            className={cn(
              "rounded-sm group-hover:underline after:absolute after:inset-0",
              focusRing,
            )}
          >
            {book.title}
          </Link>
        </p>
        <p className="mt-1 text-sm text-muted-foreground">
          {book.authors.join(", ")}
        </p>
        {children}
      </div>
    </div>
  );
}
