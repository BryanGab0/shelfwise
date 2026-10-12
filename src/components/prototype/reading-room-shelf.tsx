import type { CSSProperties } from "react";
import type { Book } from "@data/books";
import { cn } from "@/lib/utils";
import { BookCover } from "./book-cover";
import { StarRating } from "./star-rating";

/**
 * A row of books standing on a shelf. Book width grows a little with page
 * count, so the shelf looks like real volumes of different sizes.
 */
export function Shelf({
  books,
  className,
}: {
  books: Book[];
  className?: string;
}) {
  return (
    <ul
      className={cn(
        "no-scrollbar flex snap-x overflow-x-auto [--book-w:100px] md:[--book-w:128px]",
        className,
      )}
    >
      {books.map((book, i) => (
        <li
          key={book.id}
          className="flex w-[calc(var(--book-w)*1.1+1.5rem)] shrink-0 snap-start flex-col"
        >
          <div className="flex h-[calc(var(--book-w)*1.62)] items-end justify-center px-3">
            <Volume book={book} />
          </div>
          <div
            aria-hidden
            className={cn(
              "h-2.5 bg-shelf shadow-[0_10px_14px_-10px_rgb(0_0_0/0.45)]",
              i === 0 && "rounded-l-sm",
              i === books.length - 1 && "rounded-r-sm",
            )}
          />
          <div className="px-3 pt-3">
            <h3 className="line-clamp-2 font-display text-[17px] leading-snug font-medium">
              <a
                href="#"
                className="hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                {book.title}
              </a>
            </h3>
            <p className="mt-0.5 line-clamp-1 text-[13px] text-muted-foreground">
              {book.authors.join(", ")}
            </p>
            <StarRating
              value={book.averageRating}
              className="mt-1 text-xs text-highlight"
              starClassName="size-3"
            />
          </div>
        </li>
      ))}
    </ul>
  );
}

export function Volume({
  book,
  className,
}: {
  book: Book;
  className?: string;
}) {
  const scale = 0.9 + (Math.min(book.pageCount, 720) / 720) * 0.2;

  return (
    <div
      style={{ "--scale": scale } as CSSProperties}
      className={cn(
        "relative w-[calc(var(--book-w)*var(--scale))] transition-transform duration-300 motion-safe:hover:-translate-y-1.5",
        // Spine shading on the left edge.
        "after:pointer-events-none after:absolute after:inset-y-0 after:left-0 after:w-[8%] after:rounded-l-[2px] after:bg-gradient-to-r after:from-black/35 after:via-white/20 after:to-transparent",
        className,
      )}
    >
      <BookCover
        book={book}
        className="rounded-l-[2px] rounded-r-[4px] shadow-[2px_4px_10px_rgb(0_0_0/0.22),6px_10px_24px_-8px_rgb(0_0_0/0.3)]"
      />
    </div>
  );
}
