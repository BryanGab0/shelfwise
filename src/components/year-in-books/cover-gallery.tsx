import { useFormatter } from "next-intl";
import { BookCover } from "@/components/book-cover";
import { Link } from "@/i18n/navigation";
import type { ShelvedBook } from "@/lib/profile";
import { focusRing } from "@/lib/styles";
import { cn } from "@/lib/utils";

/** Every cover of the year in reading order, each with its finish month. */
export function CoverGallery({ books }: { books: ShelvedBook[] }) {
  const format = useFormatter();

  return (
    <ol className="grid grid-cols-3 gap-x-3 gap-y-5 sm:grid-cols-4 md:grid-cols-6 md:gap-x-5 lg:grid-cols-8">
      {books.map(({ book, entry }) => (
        <li key={book.id}>
          <Link
            href={`/book/${book.slug}`}
            className={cn("group block rounded-md", focusRing)}
          >
            <BookCover
              book={book}
              className="rounded-md ring-1 ring-foreground/10 transition-transform motion-safe:group-hover:-translate-y-1"
            />
          </Link>
          <time
            dateTime={entry.finishedAt}
            className="mt-1.5 block text-xs text-muted-foreground"
          >
            {format.dateTime(new Date(`${entry.finishedAt}T00:00:00Z`), {
              month: "short",
              day: "numeric",
              timeZone: "UTC",
            })}
          </time>
        </li>
      ))}
    </ol>
  );
}
