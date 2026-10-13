import { useTranslations } from "next-intl";
import type { Book, Genre } from "@/types";
import { BookCover } from "@/components/book-cover";
import { Link } from "@/i18n/navigation";
import { container, focusRing } from "@/lib/styles";
import { cn } from "@/lib/utils";
import { SectionHeading } from "./section-heading";

export type GenreWithBooks = { genre: Genre; books: Book[] };

/** Genre tiles with a fan of covers; each links to its genre page. */
export function GenreList({ genres }: { genres: GenreWithBooks[] }) {
  const t = useTranslations();

  return (
    <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
      {genres.map(({ genre, books }) => (
        <li key={genre}>
          <Link
            href={`/genre/${genre}`}
            className={cn(
              "group relative flex h-36 flex-col overflow-hidden rounded-xl border border-border bg-card p-4 hover:border-primary md:h-40",
              focusRing,
            )}
          >
            <span className="font-display text-lg leading-tight font-bold tracking-tight">
              {t(`Genres.${genre}`)}
            </span>
            <span className="text-xs text-muted-foreground">
              {t("Common.bookCount", { count: books.length })}
            </span>
            <span
              aria-hidden
              className="absolute -right-2 -bottom-10 flex md:-bottom-8"
            >
              {books.slice(0, 3).map((book, i) => (
                <BookCover
                  key={book.id}
                  book={book}
                  className={cn(
                    "-ml-8 w-16 rounded-sm shadow-lg transition-transform first:ml-0 motion-safe:group-hover:-translate-y-2",
                    i === 0 && "-rotate-6",
                    i === 2 && "rotate-6",
                  )}
                />
              ))}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function GenreGrid({ genres }: { genres: GenreWithBooks[] }) {
  const t = useTranslations();

  return (
    <section
      id="genres"
      aria-labelledby="genres-heading"
      className={cn(container, "scroll-mt-20 pt-16 md:pt-24")}
    >
      <SectionHeading
        id="genres-heading"
        title={t("Home.byGenre")}
        seeAllHref="/genres"
      />
      <GenreList genres={genres} />
    </section>
  );
}
