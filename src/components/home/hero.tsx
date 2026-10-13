import { useTranslations } from "next-intl";
import { books } from "@data/books";
import { BookCover } from "@/components/book-cover";
import { Link } from "@/i18n/navigation";
import { container, focusRing } from "@/lib/styles";
import { cn } from "@/lib/utils";

export function Hero() {
  const t = useTranslations("Home");
  const rows = [books.slice(0, 7), books.slice(7, 14), books.slice(14)];

  return (
    <section className="relative isolate overflow-hidden">
      {/* Decorative wall of covers sliding behind the headline. */}
      <div
        aria-hidden
        className="absolute top-1/2 left-[-10%] -z-10 flex w-[180%] -translate-y-1/2 -rotate-[10deg] flex-col gap-4 opacity-70 md:left-[25%] md:w-[110%] md:opacity-100"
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
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-b from-background/80 via-background/85 to-background md:bg-gradient-to-r md:from-background md:via-background/90 md:to-background/10"
      />
      <div className={cn(container, "pt-20 pb-24 md:pt-32 md:pb-36")}>
        <h1 className="max-w-[11ch] font-display text-[44px] leading-[0.95] font-extrabold tracking-[-0.035em] text-balance md:text-[76px]">
          {t("heroTitle")}
        </h1>
        <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">
          {t("heroBody")}
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <button
            type="button"
            className={cn(
              "h-12 rounded-full bg-primary px-7 font-semibold text-primary-foreground hover:opacity-90",
              focusRing,
            )}
          >
            {t("heroCta")}
          </button>
          <Link
            href="/trending"
            className={cn(
              "inline-flex h-12 items-center rounded-full border border-border bg-background/60 px-7 font-semibold backdrop-blur hover:bg-muted",
              focusRing,
            )}
          >
            {t("heroSecondary")}
          </Link>
        </div>
      </div>
    </section>
  );
}
