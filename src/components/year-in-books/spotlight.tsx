import { useFormatter, useTranslations } from "next-intl";
import type { CSSProperties } from "react";
import { BookCover } from "@/components/book-cover";
import { StarRating } from "@/components/star-rating";
import { Link } from "@/i18n/navigation";
import type { ShelvedBook } from "@/lib/profile";
import { focusRing } from "@/lib/styles";
import { cn } from "@/lib/utils";
import { panel } from "./styles";

/**
 * The year's only book, told in one panel: rating, pages, finish date,
 * genres and moods. It replaces highlights that would all name this book.
 */
export function Spotlight({ item: { book, entry } }: { item: ShelvedBook }) {
  const t = useTranslations();
  const format = useFormatter();
  const tags = [
    ...book.categories.map((g) => ({
      key: g,
      label: t(`Genres.${g}`),
      href: `/genre/${g}`,
    })),
    ...book.moods.map((m) => ({
      key: m,
      label: t(`Moods.${m}`),
      href: `/mood/${m}`,
    })),
  ];

  return (
    <div className={cn(panel, "flex flex-col gap-6 sm:flex-row sm:gap-8")}>
      <Link
        href={`/book/${book.slug}`}
        tabIndex={-1}
        aria-hidden
        className="group w-36 shrink-0 self-center sm:w-44 sm:self-start"
      >
        <BookCover
          book={book}
          className="rounded-md shadow-[0_24px_48px_-20px_var(--glow)] ring-1 ring-foreground/10 transition-transform motion-safe:group-hover:-translate-y-1"
          style={{ "--glow": book.cover.background } as CSSProperties}
        />
      </Link>
      <div className="min-w-0">
        <h3 className="font-display text-[28px] leading-tight font-bold tracking-[-0.025em] text-balance md:text-[34px]">
          <Link
            href={`/book/${book.slug}`}
            className={cn("rounded-sm hover:underline", focusRing)}
          >
            {book.title}
          </Link>
        </h3>
        <p className="mt-1 text-muted-foreground">{book.authors.join(", ")}</p>
        <dl className="mt-5 grid grid-cols-3 gap-3 border-y border-border py-4 text-sm">
          <div>
            <dt className="text-xs text-muted-foreground">
              {t("YearInBooks.ratingGiven")}
            </dt>
            <dd className="mt-1">
              {entry.rating === undefined ? (
                t("YearInBooks.notRated")
              ) : (
                <StarRating
                  value={entry.rating}
                  className="text-highlight"
                  starClassName="size-3"
                />
              )}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">
              {t("YearInBooks.pagesLabel")}
            </dt>
            <dd className="mt-1 font-semibold tabular-nums">
              {format.number(book.pageCount)}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">
              {t("YearInBooks.finished")}
            </dt>
            <dd className="mt-1 font-semibold">
              <time dateTime={entry.finishedAt}>
                {format.dateTime(new Date(`${entry.finishedAt}T00:00:00Z`), {
                  month: "short",
                  day: "numeric",
                  timeZone: "UTC",
                })}
              </time>
            </dd>
          </div>
        </dl>
        <ul
          aria-label={t("YearInBooks.tags")}
          className="mt-4 flex flex-wrap gap-2"
        >
          {tags.map(({ key, label, href }) => (
            <li key={key}>
              <Link
                href={href}
                className={cn(
                  "inline-flex h-9 items-center rounded-full border border-border px-4 text-sm font-medium hover:bg-muted",
                  focusRing,
                )}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
