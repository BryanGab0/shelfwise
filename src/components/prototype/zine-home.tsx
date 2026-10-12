import { Search } from "lucide-react";
import { DM_Sans, Unbounded } from "next/font/google";
import { useFormatter, useTranslations } from "next-intl";
import { books, moods, type Book, type Mood } from "@data/books";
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
import { ShelveButton } from "./shelve-button";
import { StarRating } from "./star-rating";
import { ThemeToggle } from "./theme-toggle";

const display = Unbounded({
  subsets: ["latin"],
  variable: "--font-zine-display",
});

const body = DM_Sans({
  subsets: ["latin"],
  variable: "--font-zine-body",
});

const container = "mx-auto w-full max-w-6xl px-4 sm:px-6";
const focusRing =
  "focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring";
// Chunky outline + hard shadow that collapses when pressed.
const pressable = cn(
  "border-2 border-border shadow-[3px_3px_0_var(--color-border)] transition-[translate,box-shadow] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0_var(--color-border)]",
  focusRing,
);

// Mood colors sit on light pastels with ink text in both themes.
const moodColors: Record<Mood, string> = {
  adventurous: "#FFB547",
  dark: "#B9A8FF",
  emotional: "#FF8FA3",
  funny: "#FFE45C",
  hopeful: "#C6F36B",
  mysterious: "#7FD8FF",
  reflective: "#F2EEE3",
  tense: "#FF9466",
};
const ink = "#1C1830";

export function ZineHome() {
  return (
    <div
      className={cn(
        display.variable,
        body.variable,
        "theme-zine min-h-dvh bg-background pb-24 text-foreground",
      )}
    >
      <Header />
      <main className={cn(container, "flex flex-col gap-12 md:gap-18")}>
        <Hero />
        <PickAVibe />
        <Trending />
        <div className="grid gap-12 md:gap-18 lg:grid-cols-[1.1fr_1fr] lg:gap-8">
          <TopRated />
          <Genres />
        </div>
        <SignUp />
      </main>
      <PrototypeFooter className={container} />
      <PrototypeSwitcher current={2} />
    </div>
  );
}

function Header() {
  const t = useTranslations("Prototype");

  return (
    <header className={cn(container, "flex h-20 items-center gap-3")}>
      <Link
        href="/prototype/2"
        aria-label={t("common.home")}
        className={cn(
          pressable,
          "-rotate-2 rounded-xl bg-highlight px-3 py-1.5 font-display text-base font-black text-highlight-foreground",
        )}
      >
        {t("common.brand")}
      </Link>
      <div className="ml-auto flex items-center gap-2">
        <button
          type="button"
          aria-label={t("common.search")}
          className={cn(
            pressable,
            "inline-flex size-11 items-center justify-center rounded-full bg-card",
          )}
        >
          <Search className="size-5" />
        </button>
        <ThemeToggle
          className={cn(pressable, "size-11 rounded-full bg-card")}
        />
        <button
          type="button"
          className={cn(
            pressable,
            "hidden h-11 rounded-full bg-card px-5 font-bold sm:block",
          )}
        >
          {t("common.signIn")}
        </button>
      </div>
    </header>
  );
}

const collage = [
  "left-[2%] top-[6%] w-[33%] -rotate-[7deg]",
  "left-[33%] top-0 z-10 w-[35%] rotate-[3deg]",
  "right-[1%] top-[12%] w-[31%] rotate-[9deg]",
  "left-[12%] bottom-0 z-20 w-[30%] rotate-[5deg]",
  "right-[14%] bottom-[2%] z-20 w-[31%] -rotate-[6deg]",
];

function Hero() {
  const t = useTranslations("Prototype");
  const picks = [books[1], books[7], books[18], books[12], books[0]];

  return (
    <section className="grid items-center gap-10 pt-4 md:grid-cols-2 md:pt-10">
      <div>
        <h1 className="font-display text-[36px] leading-[1.05] font-black tracking-[-0.03em] md:text-[54px]">
          {t("zine.heroTitle")}
        </h1>
        <p className="mt-5 max-w-md text-lg leading-relaxed text-muted-foreground">
          {t("zine.heroBody")}
        </p>
        <button
          type="button"
          className={cn(
            pressable,
            "mt-8 h-13 rounded-full bg-primary px-7 text-lg font-bold text-primary-foreground",
          )}
        >
          {t("zine.heroCta")}
        </button>
      </div>
      <div className="relative mx-auto aspect-[1/0.95] w-full max-w-[520px]">
        {picks.map((book, i) => (
          <div key={book.id} className={cn("absolute", collage[i])}>
            <div className="overflow-hidden rounded-xl border-2 border-border shadow-[5px_5px_0_var(--color-border)]">
              <BookCover book={book} />
            </div>
            <RatingSticker book={book} className="-top-4 -right-4" />
          </div>
        ))}
      </div>
    </section>
  );
}

function RatingSticker({
  book,
  className,
}: {
  book: Book;
  className?: string;
}) {
  const t = useTranslations("Prototype.common");
  const format = useFormatter();
  const rating = format.number(book.averageRating, {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  });

  return (
    <span
      className={cn(
        "absolute grid size-12 rotate-12 place-items-center rounded-full border-2 border-border bg-highlight font-display text-sm font-black text-highlight-foreground",
        className,
      )}
    >
      <span aria-hidden>{rating}</span>
      <span className="sr-only">{t("rating", { rating })}</span>
    </span>
  );
}

function SectionTitle({
  id,
  title,
  hint,
}: {
  id: string;
  title: string;
  hint?: string;
}) {
  return (
    <div className="mb-6">
      <h2
        id={id}
        className="font-display text-2xl leading-tight font-black tracking-[-0.02em] md:text-4xl"
      >
        {title}
      </h2>
      {hint && <p className="mt-2 text-muted-foreground">{hint}</p>}
    </div>
  );
}

function PickAVibe() {
  const t = useTranslations("Prototype");

  return (
    <section
      id="moods"
      aria-labelledby="vibe-heading"
      className="rounded-[28px] border-2 border-border bg-accent p-6 text-accent-foreground shadow-[6px_6px_0_var(--color-border)] md:p-10"
    >
      <h2
        id="vibe-heading"
        className="font-display text-2xl font-black tracking-[-0.02em] md:text-4xl"
      >
        {t("zine.pickVibe")}
      </h2>
      <p className="mt-2">{t("zine.pickVibeHint")}</p>
      <ul className="mt-6 flex flex-wrap gap-3">
        {moods.map((mood, i) => (
          <li key={mood}>
            <a
              href="#"
              style={{ backgroundColor: moodColors[mood], color: ink }}
              className={cn(
                "inline-flex h-12 items-center gap-2 rounded-full border-2 border-[#1C1830] px-5 font-bold shadow-[3px_3px_0_#1C1830] transition-[translate,box-shadow] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0_#1C1830] md:h-14 md:text-lg",
                i % 2 ? "rotate-1" : "-rotate-1",
                focusRing,
              )}
            >
              <span>{t(`moods.${mood}`)}</span>
              <span className="rounded-full bg-[#1C1830] px-2 text-xs text-white tabular-nums">
                {getBooksByMood(mood).length}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Trending() {
  const t = useTranslations("Prototype");

  return (
    <section id="trending" aria-labelledby="trending-heading">
      <SectionTitle
        id="trending-heading"
        title={t("common.trending")}
        hint={t("common.trendingHint")}
      />
      <ol className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 lg:grid-cols-5">
        {getTrendingBooks(10).map((book, i) => (
          <li key={book.id}>
            <article className="flex h-full flex-col rounded-2xl border-2 border-border bg-card p-3 shadow-[4px_4px_0_var(--color-border)]">
              <div className="relative">
                <div className="overflow-hidden rounded-lg border-2 border-border">
                  <BookCover book={book} />
                </div>
                <span className="absolute -top-3 -left-3 grid size-9 -rotate-6 place-items-center rounded-full border-2 border-border bg-primary font-display text-sm font-black text-primary-foreground">
                  <span aria-hidden>{i + 1}</span>
                  <span className="sr-only">
                    {t("common.rank", { rank: i + 1 })}
                  </span>
                </span>
                <RatingSticker
                  book={book}
                  className="-top-3 -right-3 size-11 text-xs"
                />
              </div>
              <h3 className="mt-3 line-clamp-2 leading-snug font-bold">
                <a href="#" className={cn("hover:underline", focusRing)}>
                  {book.title}
                </a>
              </h3>
              <p className="text-sm text-muted-foreground">
                {book.authors.join(", ")}
              </p>
              <ul className="mt-2 mb-3 flex flex-wrap gap-1">
                {book.moods.slice(0, 2).map((mood) => (
                  <li
                    key={mood}
                    style={{ backgroundColor: moodColors[mood], color: ink }}
                    className="rounded-full border border-border px-2 py-0.5 text-[11px] font-bold"
                  >
                    {t(`moods.${mood}`)}
                  </li>
                ))}
              </ul>
              <ShelveButton
                bookTitle={book.title}
                className={cn(
                  pressable,
                  "mt-auto inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-full bg-background text-xs font-bold",
                )}
                activeClassName="bg-highlight text-highlight-foreground"
              />
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}

function TopRated() {
  const t = useTranslations("Prototype");

  return (
    <section
      id="top-rated"
      aria-labelledby="top-rated-heading"
      className="rounded-[28px] border-2 border-border bg-card p-5 shadow-[6px_6px_0_var(--color-border)] md:p-8"
    >
      <SectionTitle
        id="top-rated-heading"
        title={t("common.topRated")}
        hint={t("common.topRatedHint")}
      />
      <ol className="divide-y-2 divide-dashed divide-border/40">
        {getTopRatedBooks(5).map((book, i) => (
          <li key={book.id} className="flex items-center gap-4 py-3">
            <span
              aria-hidden
              className="w-8 font-display text-3xl font-black text-primary"
            >
              {i + 1}
            </span>
            <div className="w-12 shrink-0 overflow-hidden rounded-md border-2 border-border">
              <BookCover book={book} />
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="truncate font-bold">
                <a href="#" className={cn("hover:underline", focusRing)}>
                  {book.title}
                </a>
              </h3>
              <p className="truncate text-sm text-muted-foreground">
                {book.authors.join(", ")}
              </p>
              <div className="mt-1 flex flex-wrap items-center gap-x-2 text-sm">
                <StarRating
                  value={book.averageRating}
                  className="text-primary"
                />
                <span className="text-muted-foreground">
                  {t("common.ratingsCount", { count: book.ratingsCount })}
                </span>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

const genreTiles = [
  "bg-primary text-primary-foreground",
  "bg-highlight text-highlight-foreground",
  "bg-card text-card-foreground",
  "bg-accent text-accent-foreground",
];

function Genres() {
  const t = useTranslations("Prototype");

  return (
    <section id="genres" aria-labelledby="genres-heading">
      <SectionTitle id="genres-heading" title={t("common.byGenre")} />
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {getGenresWithBooks().map(({ genre, books }, i) => (
          <li key={genre}>
            <a
              href="#"
              className={cn(
                pressable,
                "flex h-full min-h-28 flex-col justify-between gap-3 rounded-2xl p-3.5",
                genreTiles[i % genreTiles.length],
              )}
            >
              <span className="font-display text-sm leading-tight font-bold">
                {t(`genres.${genre}`)}
              </span>
              <span className="flex items-end justify-between">
                <span aria-hidden className="flex">
                  {books.slice(0, 3).map((book) => (
                    <span
                      key={book.id}
                      className="-ml-3 w-8 overflow-hidden rounded-sm border-2 border-border first:ml-0"
                    >
                      <BookCover book={book} />
                    </span>
                  ))}
                </span>
                <span className="text-xs font-bold">
                  {t("common.bookCount", { count: books.length })}
                </span>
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
    <section className="relative rounded-[28px] border-2 border-border bg-primary p-8 text-primary-foreground shadow-[6px_6px_0_var(--color-border)] md:p-12">
      <h2 className="max-w-[16ch] font-display text-3xl leading-[1.05] font-black tracking-[-0.03em] md:text-5xl">
        {t("zine.ctaTitle")}
      </h2>
      <p className="mt-4 max-w-md text-lg">{t("zine.ctaBody")}</p>
      <button
        type="button"
        className={cn(
          pressable,
          "mt-8 h-13 rounded-full bg-highlight px-7 text-lg font-bold text-highlight-foreground",
        )}
      >
        {t("common.signUp")}
      </button>
    </section>
  );
}
