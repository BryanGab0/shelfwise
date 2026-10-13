import { useTranslations } from "next-intl";
import { BookGrid } from "@/components/listing/book-grid";
import { Link } from "@/i18n/navigation";
import { genres } from "@data/books";
import { getGenresWithBooks, getTrendingBooks } from "@/lib/books";
import { focusRing } from "@/lib/styles";
import { cn } from "@/lib/utils";

/** Genres and trending books, shown for an empty field or a search with no hits. */
export function SearchSuggestions({
  heading,
  className,
}: {
  heading: string;
  className?: string;
}) {
  const t = useTranslations();
  const available = new Set(getGenresWithBooks().map((g) => g.genre));

  return (
    <div className={cn("mt-10", className)}>
      <section aria-labelledby="suggest-genres">
        <h2
          id="suggest-genres"
          className="mb-4 font-display text-[28px] leading-tight font-bold tracking-[-0.025em]"
        >
          {heading}
        </h2>
        <p className="mb-3 text-sm text-muted-foreground">
          {t("Home.byGenre")}
        </p>
        <ul className="flex flex-wrap gap-2">
          {genres
            .filter((genre) => available.has(genre))
            .map((genre) => (
              <li key={genre}>
                <Link
                  href={`/genre/${genre}`}
                  className={cn(
                    "inline-flex h-10 items-center rounded-full border border-border bg-card px-4 text-sm font-medium hover:border-primary",
                    focusRing,
                  )}
                >
                  {t(`Genres.${genre}`)}
                </Link>
              </li>
            ))}
        </ul>
      </section>

      <section aria-labelledby="suggest-trending" className="mt-12">
        <h2
          id="suggest-trending"
          className="mb-6 font-display text-[28px] leading-tight font-bold tracking-[-0.025em]"
        >
          {t("Home.trending")}
        </h2>
        <BookGrid books={getTrendingBooks(10)} ranked />
      </section>
    </div>
  );
}
