import { Search } from "lucide-react";
import { Hanken_Grotesk, Newsreader } from "next/font/google";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import {
  getGenresWithBooks,
  getTopRatedBooks,
  getTrendingBooks,
} from "@/lib/books";
import { cn } from "@/lib/utils";
import { MoodShelf } from "./mood-shelf";
import { PrototypeFooter } from "./prototype-footer";
import { PrototypeSwitcher } from "./prototype-switcher";
import { Shelf, Volume } from "./reading-room-shelf";
import { StarRating } from "./star-rating";
import { ThemeToggle } from "./theme-toggle";

const display = Newsreader({
  subsets: ["latin"],
  variable: "--font-reading-display",
  axes: ["opsz"],
  style: ["normal", "italic"],
});

const body = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-reading-body",
});

const container = "mx-auto w-full max-w-[1120px] px-4 sm:px-8";
const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

export function ReadingRoomHome() {
  return (
    <div
      className={cn(
        display.variable,
        body.variable,
        "theme-reading-room min-h-dvh bg-background pb-24 text-foreground",
      )}
    >
      <Header />
      <main>
        <Hero />
        <Trending />
        <TopRated />
        <Genres />
        <SignUp />
      </main>
      <PrototypeFooter className={container} />
      <PrototypeSwitcher current={3} />
    </div>
  );
}

function Header() {
  const t = useTranslations("Prototype");
  const links = [
    ["#trending", t("nav.trending")],
    ["#top-rated", t("nav.topRated")],
    ["#genres", t("nav.genres")],
  ] as const;

  return (
    <header className="border-b border-border">
      <div className={cn(container, "flex h-16 items-center gap-8")}>
        <Link
          href="/prototype/3"
          aria-label={t("common.home")}
          className={cn(
            "font-display text-[26px] font-medium tracking-[-0.01em] italic",
            focusRing,
          )}
        >
          {t("common.brand")}
        </Link>
        <nav aria-label={t("nav.label")} className="hidden md:block">
          <ul className="flex gap-6 text-[15px] text-muted-foreground">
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
        <div className="ml-auto flex items-center gap-2">
          <form role="search" className="relative hidden lg:block">
            <label htmlFor="rr-search" className="sr-only">
              {t("common.search")}
            </label>
            <Search
              aria-hidden
              className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
            />
            <input
              id="rr-search"
              type="search"
              placeholder={t("common.searchPlaceholder")}
              className="h-10 w-64 rounded-full border border-input bg-card pr-4 pl-10 text-sm placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-ring"
            />
          </form>
          <button
            type="button"
            aria-label={t("common.search")}
            className={cn(
              "inline-flex size-10 items-center justify-center rounded-full hover:bg-muted lg:hidden",
              focusRing,
            )}
          >
            <Search className="size-5" />
          </button>
          <ThemeToggle className="rounded-full hover:bg-muted" />
          <button
            type="button"
            className={cn(
              "h-10 rounded-full px-3 text-[15px] font-medium hover:bg-muted",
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
  const t = useTranslations("Prototype.readingRoom");

  return (
    <section className={cn(container, "pt-14 md:pt-24")}>
      <h1 className="max-w-[14ch] font-display text-[42px] leading-[1.04] font-normal tracking-[-0.015em] text-balance md:text-[64px]">
        {t("heroTitle")}
      </h1>
      <p className="mt-5 mb-10 max-w-[34rem] font-display text-lg leading-[1.6] text-muted-foreground md:text-xl">
        {t("heroBody")}
      </p>
      <MoodShelf />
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
  return (
    <div className="mb-8 max-w-[680px]">
      <h2
        id={id}
        className="font-display text-[30px] leading-tight font-normal tracking-[-0.01em] md:text-[36px]"
      >
        {title}
      </h2>
      {hint && (
        <p className="mt-1.5 text-[15px] text-muted-foreground">{hint}</p>
      )}
    </div>
  );
}

function Trending() {
  const t = useTranslations("Prototype.common");

  return (
    <section
      id="trending"
      aria-labelledby="trending-heading"
      className={cn(container, "pt-20 md:pt-32")}
    >
      <SectionHeading
        id="trending-heading"
        title={t("trending")}
        hint={t("trendingHint")}
      />
      <Shelf books={getTrendingBooks(8)} />
    </section>
  );
}

function TopRated() {
  const t = useTranslations("Prototype.common");

  return (
    <section
      id="top-rated"
      aria-labelledby="top-rated-heading"
      className={cn(
        container,
        "grid gap-2 pt-20 md:grid-cols-[280px_1fr] md:gap-12 md:pt-32",
      )}
    >
      <div className="md:sticky md:top-8 md:self-start">
        <SectionHeading
          id="top-rated-heading"
          title={t("topRated")}
          hint={t("topRatedHint")}
        />
      </div>
      <ol className="max-w-[680px] border-t border-border">
        {getTopRatedBooks(5).map((book, i) => (
          <li
            key={book.id}
            className="grid grid-cols-[auto_1fr] gap-5 border-b border-border py-7 [--book-w:64px] md:[--book-w:76px]"
          >
            <Volume book={book} className="self-start" />
            <div className="min-w-0">
              <p className="text-[13px] text-muted-foreground tabular-nums">
                {t("rank", { rank: i + 1 })}
              </p>
              <h3 className="font-display text-[22px] leading-snug font-medium">
                <a href="#" className={cn("hover:underline", focusRing)}>
                  {book.title}
                </a>
              </h3>
              <p className="text-sm text-muted-foreground">
                {book.authors.join(", ")}
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                <StarRating
                  value={book.averageRating}
                  className="text-highlight"
                />
                <span className="text-muted-foreground">
                  {t("ratingsCount", { count: book.ratingsCount })}
                </span>
              </div>
              <p className="mt-3 line-clamp-2 font-display text-[17px] leading-[1.6] text-muted-foreground">
                {book.description}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Genres() {
  const t = useTranslations("Prototype");

  return (
    <section
      id="genres"
      aria-labelledby="genres-heading"
      className={cn(container, "pt-20 md:pt-32")}
    >
      <SectionHeading id="genres-heading" title={t("common.byGenre")} />
      <ul className="grid border-t border-border sm:grid-cols-2 sm:gap-x-10 lg:grid-cols-3">
        {getGenresWithBooks().map(({ genre, books }) => (
          <li key={genre} className="border-b border-border">
            <a
              href="#"
              className={cn(
                "group flex items-center gap-4 py-4 hover:text-primary",
                focusRing,
              )}
            >
              <span aria-hidden className="flex items-end gap-0.5">
                {books.slice(0, 4).map((book, i) => (
                  <span
                    key={book.id}
                    className="w-2 rounded-[1px] transition-transform motion-safe:group-hover:-translate-y-0.5"
                    style={{
                      backgroundColor: book.cover.background,
                      height: `${26 + ((i * 7) % 12)}px`,
                      boxShadow:
                        "inset 1px 0 0 rgb(255 255 255 / 0.25), 0 0 0 1px rgb(0 0 0 / 0.08)",
                    }}
                  />
                ))}
              </span>
              <span className="font-display text-xl">
                {t(`genres.${genre}`)}
              </span>
              <span className="ml-auto text-sm text-muted-foreground tabular-nums">
                {t("common.bookCount", { count: books.length })}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

function SignUp() {
  const t = useTranslations("Prototype");

  return (
    <section className={cn(container, "pt-20 md:pt-32")}>
      <div className="grid gap-8 rounded-2xl border border-border bg-card p-8 md:grid-cols-[1fr_auto] md:items-end md:p-14">
        <div>
          <h2 className="max-w-[20ch] font-display text-[32px] leading-[1.1] font-normal tracking-[-0.01em] md:text-[42px]">
            {t("readingRoom.ctaTitle")}
          </h2>
          <p className="mt-4 max-w-md leading-relaxed text-muted-foreground">
            {t("readingRoom.ctaBody")}
          </p>
        </div>
        <button
          type="button"
          className={cn(
            "h-12 justify-self-start rounded-full bg-primary px-7 font-medium text-primary-foreground hover:opacity-90",
            focusRing,
          )}
        >
          {t("common.signUp")}
        </button>
      </div>
    </section>
  );
}
