import { useTranslations } from "next-intl";
import type { CSSProperties } from "react";
import type { Book } from "@data/books";
import { BookCover } from "@/components/book-cover";
import { StarRating } from "@/components/star-rating";
import { coverGlowColor } from "@/lib/books";
import { Link } from "@/i18n/navigation";
import { container, focusRing } from "@/lib/styles";
import { cn } from "@/lib/utils";
import { ShelfButton } from "./shelf-button";

/** Featured cover and the key facts about the book. */
export function BookHero({ book }: { book: Book }) {
  const t = useTranslations();
  const author = book.authors.join(", ");
  const year = new Date(book.publishedDate).getUTCFullYear();

  return (
    <section
      aria-labelledby="book-title"
      style={{ "--glow": book.cover.background } as CSSProperties}
    >
      <div
        className={cn(
          container,
          "flex flex-col items-center gap-8 pt-10 pb-12 text-center md:flex-row md:items-end md:gap-12 md:pt-16 md:pb-16 md:text-left",
        )}
      >
        <BookCover
          book={book}
          className="w-48 shrink-0 rounded-md shadow-[0_30px_60px_-20px_var(--glow)] ring-1 ring-foreground/10 md:w-64"
        />
        <div className="flex w-full max-w-xl flex-col items-center md:items-start">
          <ul className="flex flex-wrap justify-center gap-x-2 text-xs font-semibold tracking-[0.12em] text-muted-foreground uppercase md:justify-start">
            {book.categories.map((genre, i) => (
              <li key={genre}>
                {i > 0 && (
                  <span aria-hidden className="mr-2">
                    ·
                  </span>
                )}
                <Link
                  href={`/genre/${genre}`}
                  className={cn(
                    "hover:text-foreground hover:underline",
                    focusRing,
                  )}
                >
                  {t(`Genres.${genre}`)}
                </Link>
              </li>
            ))}
          </ul>
          <h1
            id="book-title"
            className="mt-3 font-display text-[40px] leading-[0.95] font-extrabold tracking-[-0.035em] text-balance md:text-[64px]"
          >
            {book.title}
          </h1>
          {book.subtitle && (
            <p className="mt-3 text-lg text-balance text-muted-foreground">
              {book.subtitle}
            </p>
          )}
          <p className="mt-3 text-lg font-medium">{t("Book.by", { author })}</p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm text-muted-foreground md:justify-start">
            <StarRating
              value={book.averageRating}
              className="text-base text-highlight"
              starClassName="size-4"
            />
            <span>{t("Book.ratingsCount", { count: book.ratingsCount })}</span>
            <span aria-hidden>·</span>
            <span>{year}</span>
            <span aria-hidden>·</span>
            <span>{t("Book.pageCount", { count: book.pageCount })}</span>
          </div>
          <ShelfButton className="mt-7 w-full max-w-md" />
        </div>
      </div>
    </section>
  );
}

/**
 * Soft light in the cover's color behind the top of the page. It is taller
 * than the hero and fades out on its own, so it never ends in a hard edge.
 * Place it first inside a `relative isolate` container.
 */
export function CoverGlow({ book }: { book: Book }) {
  return (
    <div
      aria-hidden
      className="cover-glow pointer-events-none absolute inset-x-0 top-0 -z-10 h-[1100px] md:h-[900px]"
      style={{ "--glow": coverGlowColor(book) } as CSSProperties}
    />
  );
}
