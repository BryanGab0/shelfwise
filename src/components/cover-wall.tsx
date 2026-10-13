import { books as catalog, type Book } from "@data/books";
import { BookCover } from "@/components/book-cover";
import { cn } from "@/lib/utils";

type CoverWallProps = {
  /** Covers to show; short lists repeat to fill the rows. */
  books?: Book[];
  className?: string;
};

/** Decorative tilted wall of covers sliding sideways. Position it with `className`. */
export function CoverWall({ books = catalog, className }: CoverWallProps) {
  const filled = Array.from(
    { length: Math.max(books.length, 20) },
    (_, i) => books[i % books.length],
  );
  const rows = [filled.slice(0, 7), filled.slice(7, 14), filled.slice(14)];

  return (
    <div
      aria-hidden
      className={cn(
        "absolute -z-10 flex -rotate-[10deg] flex-col gap-4",
        className,
      )}
    >
      {rows.map((row, i) => (
        <div key={i} className="cover-wall-row flex w-max gap-4">
          {[...row, ...row].map((book, j) => (
            <BookCover
              key={`${book.id}-${j}`}
              book={book}
              className="w-28 rounded-md md:w-36"
            />
          ))}
        </div>
      ))}
    </div>
  );
}
