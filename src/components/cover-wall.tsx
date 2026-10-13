import { books } from "@data/books";
import { BookCover } from "@/components/book-cover";
import { cn } from "@/lib/utils";

/** Decorative tilted wall of covers sliding sideways. Position it with `className`. */
export function CoverWall({ className }: { className?: string }) {
  const rows = [books.slice(0, 7), books.slice(7, 14), books.slice(14)];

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
