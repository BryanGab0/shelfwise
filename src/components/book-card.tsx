import { useTranslations } from "next-intl";
import type { CSSProperties } from "react";
import type { Book } from "@data/books";
import { BookCover } from "@/components/book-cover";
import { StarRating } from "@/components/star-rating";
import { Link } from "@/i18n/navigation";
import { focusRing } from "@/lib/styles";
import { cn } from "@/lib/utils";

type BookCardProps = {
  book: Book;
  /** Position in a ranked list, announced to screen readers. */
  rank?: number;
  className?: string;
};

/** Cover, title, author and average. The link covers the whole card. */
export function BookCard({ book, rank, className }: BookCardProps) {
  const t = useTranslations("Common");

  return (
    <article className={cn("group relative", className)}>
      {rank !== undefined && (
        <span className="sr-only">{t("rank", { rank })}</span>
      )}
      <BookCover
        book={book}
        className="rounded-md shadow-[0_18px_36px_-18px_var(--glow)] transition-transform motion-safe:group-hover:-translate-y-1"
        style={{ "--glow": book.cover.background } as CSSProperties}
      />
      <h3 className="mt-3 line-clamp-1 text-sm font-semibold">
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
  );
}
