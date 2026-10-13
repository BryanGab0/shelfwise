import type { Book } from "@data/books";
import { BookCard } from "@/components/book-card";
import { cn } from "@/lib/utils";

type BookGridProps = {
  books: Book[];
  /** Shows the position as an outlined number peeking out behind each cover. */
  ranked?: boolean;
  className?: string;
};

export function BookGrid({ books, ranked = false, className }: BookGridProps) {
  return (
    <ol
      className={cn(
        "grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:grid-cols-4 md:gap-x-6 lg:grid-cols-5",
        ranked && "gap-y-10",
        className,
      )}
    >
      {books.map((book, i) => (
        <li key={book.id} className="relative">
          {ranked && (
            <span
              aria-hidden
              className="absolute -top-5 -left-1 font-display text-[80px] leading-none font-extrabold tracking-[-0.06em] text-transparent [-webkit-text-stroke:2px_var(--color-primary)] md:text-[96px]"
            >
              {i + 1}
            </span>
          )}
          <BookCard
            book={book}
            rank={ranked ? i + 1 : undefined}
            className={cn(ranked && "ml-6 md:ml-8")}
          />
        </li>
      ))}
    </ol>
  );
}
