import { Search } from "lucide-react";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import { useTranslations } from "next-intl";
import type { CSSProperties } from "react";
import { books, moods, type Book } from "@data/books";
import { Link } from "@/i18n/navigation";
import {
  getBooksByMood,
  getGenresWithBooks,
  getTopRatedBooks,
  getTrendingBooks,
} from "@/lib/books";
import { cn } from "@/lib/utils";
import { BookCover } from "./book-cover";
import { PrototypeFooter } from "./prototype-footer";
import { PrototypeSwitcher } from "./prototype-switcher";
import { StarRating } from "./star-rating";
import { ThemeToggle } from "./theme-toggle";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-marquee-display",
  axes: ["opsz", "wdth"],
});

const body = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-marquee-body",
});

const container = "mx-auto w-full max-w-[1200px] px-4 sm:px-6";
const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

export function MarqueeHome() {
  const t = useTranslations("Prototype");

  return (
    <div
      className={cn(
        display.variable,
        body.variable,
        "theme-marquee min-h-dvh bg-background pb-24 text-foreground",
      )}
    >
      <Header />
      <main>
        <Hero />
        <BookRail
          id="trending"
          title={t("common.trending")}
          hint={t("common.trendingHint")}
          books={getTrendingBooks(10)}
          ranked
        />
        <BookRail
          id="top-rated"
          title={t("common.topRated")}
          hint={t("common.topRatedHint")}
          books={getTopRatedBooks(10)}
        />
        <Genres />
        <Moods />
        <SignUpBand />
      </main>
      <PrototypeFooter className={container} />
      <PrototypeSwitcher current={1} />
    </div>
  );
}

function Header() {
  const t = useTranslations("Prototype");
  const links = [
    ["#trending", t("nav.trending")],
    ["#top-rated", t("nav.topRated")],
    ["#genres", t("nav.genres")],
    ["#moods", t("nav.moods")],
  ] as const;

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <div className={cn(container, "flex h-16 items-center gap-8")}>
        <Link
          href="/prototype/1"
          aria-label={t("common.home")}
          className={cn(
            "font-display text-[22px] font-extrabold tracking-[-0.04em]",
            focusRing,
          )}
        >
          {t("common.brand")}
        </Link>
        <nav aria-label={t("nav.label")} className="hidden md:block">
          <ul className="flex gap-6 text-sm font-medium text-muted-foreground">
            {links.map(([href, label]) => (
              <li key={href}>
                <a
                  href={href}
                  className={cn("hover:text-foreground", focusRing)}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="ml-auto flex items-center gap-1">
          <button
            type="button"
            aria-label={t("common.search")}
            className={cn(
              "inline-flex size-10 items-center justify-center rounded-full hover:bg-muted",
              focusRing,
            )}
          >
            <Search className="size-5" />
          </button>
          <ThemeToggle className="rounded-full hover:bg-muted" />
          <button
            type="button"
            className={cn(
              "ml-2 h-10 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground hover:opacity-90",
              focusRing,
            )}
          >
            {t("common.signIn")}
          </button>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  const t = useTranslations("Prototype");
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
          {t("marquee.heroTitle")}
        </h1>
        <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">
          {t("marquee.heroBody")}
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <button
            type="button"
            className={cn(
              "h-12 rounded-full bg-primary px-7 font-semibold text-primary-foreground hover:opacity-90",
              focusRing,
            )}
          >
            {t("marquee.heroCta")}
          </button>
          <a
            href="#trending"
            className={cn(
              "inline-flex h-12 items-center rounded-full border border-border bg-background/60 px-7 font-semibold backdrop-blur hover:bg-muted",
              focusRing,
            )}
          >
            {t("marquee.heroSecondary")}
          </a>
        </div>
      </div>
    </section>
  );
}

function SectionHeading({
  id,
  title,
  hint,
}: {
  id: string;
  title: string;
  hint?: string;
}) {
  const t = useTranslations("Prototype.common");
  return (
    <div className="mb-6 flex items-end justify-between gap-4">
      <div>
        <h2
          id={id}
          className="font-display text-[28px] leading-tight font-bold tracking-[-0.025em] md:text-[34px]"
        >
          {title}
        </h2>
        {hint && <p className="mt-1 text-sm text-muted-foreground">{hint}</p>}
      </div>
      <a
        href="#"
        className={cn(
          "shrink-0 text-sm font-semibold text-primary hover:underline",
          focusRing,
        )}
      >
        {t("seeAll")}
      </a>
    </div>
  );
}

function BookRail({
  id,
  title,
  hint,
  books,
  ranked = false,
}: {
  id: string;
  title: string;
  hint: string;
  books: Book[];
  ranked?: boolean;
}) {
  const t = useTranslations("Prototype.common");

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="scroll-mt-20 pt-16 md:pt-24"
    >
      <div className={container}>
        <SectionHeading id={`${id}-heading`} title={title} hint={hint} />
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
            <article className="relative w-32 md:w-40">
              {ranked && (
                <span className="sr-only">{t("rank", { rank: i + 1 })}</span>
              )}
              <BookCover
                book={book}
                className="rounded-md shadow-[0_18px_36px_-18px_var(--glow)] transition-transform motion-safe:hover:-translate-y-1"
                {...glow(book)}
              />
              <h3 className="mt-3 line-clamp-1 text-sm font-semibold">
                <a href="#" className={cn("hover:underline", focusRing)}>
                  {book.title}
                </a>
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

function glow(book: Book) {
  return { style: { "--glow": book.cover.background } as CSSProperties };
}

function Genres() {
  const t = useTranslations("Prototype");

  return (
    <section
      id="genres"
      aria-labelledby="genres-heading"
      className={cn(container, "scroll-mt-20 pt-16 md:pt-24")}
    >
      <SectionHeading id="genres-heading" title={t("common.byGenre")} />
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
        {getGenresWithBooks().map(({ genre, books }) => (
          <li key={genre}>
            <a
              href="#"
              className={cn(
                "group relative flex h-36 flex-col overflow-hidden rounded-xl border border-border bg-card p-4 hover:border-primary md:h-40",
                focusRing,
              )}
            >
              <span className="font-display text-lg leading-tight font-bold tracking-tight">
                {t(`genres.${genre}`)}
              </span>
              <span className="text-xs text-muted-foreground">
                {t("common.bookCount", { count: books.length })}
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
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Moods() {
  const t = useTranslations("Prototype");

  return (
    <section
      id="moods"
      aria-labelledby="moods-heading"
      className={cn(container, "scroll-mt-20 pt-16 md:pt-24")}
    >
      <SectionHeading id="moods-heading" title={t("common.byMood")} />
      <ul className="flex flex-wrap gap-2">
        {moods.map((mood) => (
          <li key={mood}>
            <a
              href="#"
              className={cn(
                "inline-flex h-11 items-center gap-2 rounded-full border border-border px-5 font-medium hover:border-primary hover:bg-muted",
                focusRing,
              )}
            >
              {t(`moods.${mood}`)}
              <span className="text-sm text-muted-foreground tabular-nums">
                {getBooksByMood(mood).length}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

function SignUpBand() {
  const t = useTranslations("Prototype");

  return (
    <section className={cn(container, "pt-16 md:pt-24")}>
      <div className="relative overflow-hidden rounded-3xl bg-primary px-6 py-12 text-primary-foreground md:px-14 md:py-16">
        <h2 className="max-w-[18ch] font-display text-[32px] leading-[1] font-extrabold tracking-[-0.03em] md:text-[48px]">
          {t("marquee.ctaTitle")}
        </h2>
        <p className="mt-4 max-w-md opacity-85">{t("marquee.ctaBody")}</p>
        <button
          type="button"
          className={cn(
            "mt-8 h-12 rounded-full bg-background px-7 font-semibold text-foreground hover:opacity-90",
            focusRing,
          )}
        >
          {t("common.signUp")}
        </button>
      </div>
    </section>
  );
}
