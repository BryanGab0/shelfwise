import { useTranslations } from "next-intl";
import type { CSSProperties } from "react";
import type { Book } from "@data/books";
import { BookCover } from "@/components/book-cover";
import { StarRating } from "@/components/star-rating";
import { Link } from "@/i18n/navigation";
import { container, focusRing } from "@/lib/styles";
import { cn } from "@/lib/utils";
import { SectionHeading } from "./section-heading";

type BookRailProps = {
  id: string;
  title: string;
  hint: string;
  books: Book[];
  /** Shows the position as a large outlined number behind each cover. */
  ranked?: boolean;
  /** Shows the "See all" link next to the heading. */
  seeAll?: boolean;
};

export function BookRail({
  id,
  title,
  hint,
  books,
  ranked = false,
  seeAll = true,
}: BookRailProps) {
  const t = useTranslations("Common");

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="scroll-mt-20 pt-16 md:pt-24"
    >
      <div className={container}>
        <SectionHeading
          id={`${id}-heading`}
          title={title}
          hint={hint}
          seeAll={seeAll}
        />
      </div>
      <ol
        className={cn(
          container,
          "no-scrollbar flex snap-x snap-mandatory scroll-px-4 gap-5 overflow-x-auto pb-4 sm:scroll-px-6 md:gap-7",
        )}
      >
        {books.map((book, i) => (
          <li key={book.id} className="flex shrink-0 snap-start items-start">
            {ranked && (
              <span
                aria-hidden
                className="-mr-3 font-display text-[112px] leading-[0.8] font-extrabold tracking-[-0.06em] text-transparent [-webkit-text-stroke:2px_var(--color-primary)] md:-mr-4 md:text-[150px]"
              >
                {i + 1}
              </span>
            )}
            <article className="group relative w-32 md:w-40">
              {ranked && (
                <span className="sr-only">{t("rank", { rank: i + 1 })}</span>
              )}
              <BookCover
                book={book}
                className="rounded-md shadow-[0_18px_36px_-18px_var(--glow)] transition-transform motion-safe:group-hover:-translate-y-1"
                style={{ "--glow": book.cover.background } as CSSProperties}
              />
              <h3 className="mt-3 line-clamp-1 text-sm font-semibold">
                {/* The link covers the whole card, cover included. */}
                <Link
                  href={`/book/${book.slug}`}
                  className={cn(
                    "rounded-sm group-hover:underline after:absolute after:inset-0 after:rounded-md",
                    focusRing,
                  )}
                >
                  {book.title}
                </Link>
              </h3>
              <p className="line-clamp-1 text-xs text-muted-foreground">
                {book.authors.join(", ")}
              </p>
              <StarRating
                value={book.averageRating}
                className="mt-1.5 text-xs text-highlight"
                starClassName="size-3"
              />
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}
