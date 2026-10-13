"use client";

import { useFormatter, useTranslations } from "next-intl";
import type { CSSProperties, ReactNode, Ref } from "react";
import type { User } from "@data/users";
import { BookCover } from "@/components/book-cover";
import { StarRating } from "@/components/star-rating";
import { cn } from "@/lib/utils";
import type { YearInBooks } from "@/lib/year-in-books";
import { SoFarSticker } from "./so-far-sticker";

export const storyCards = ["summary", "favorites", "covers"] as const;

export type StoryCardId = (typeof storyCards)[number];

/** Card size on screen; the image export scales it to 1080 × 1920. */
export const STORY_WIDTH = 288;

/** Covers shown on the covers card before the "+N" tile. */
const COVER_GRID = 12;

type StoryCardProps = {
  id: StoryCardId;
  user: User;
  recap: YearInBooks;
  ref?: Ref<HTMLDivElement>;
};

/**
 * A 9:16 card for stories. It follows the page theme, and everything in it is
 * drawn with plain elements so it can be saved as an image.
 */
export function StoryCard({ id, user, recap, ref }: StoryCardProps) {
  const lead = recap.topRated[0]?.book ?? recap.books[0]?.book;

  return (
    <div
      ref={ref}
      className="relative isolate flex aspect-[9/16] flex-col overflow-hidden bg-background p-6 text-foreground"
      style={{ width: STORY_WIDTH }}
    >
      {lead && (
        <div
          aria-hidden
          className="cover-glow absolute inset-x-0 top-0 -z-10 h-3/4"
          style={{ "--glow": lead.cover.background } as CSSProperties}
        />
      )}
      <CardTop recap={recap} />
      <div className="flex min-h-0 flex-1 flex-col">
        {id === "summary" && <SummaryBody recap={recap} />}
        {id === "favorites" && <FavoritesBody recap={recap} />}
        {id === "covers" && <CoversBody recap={recap} />}
      </div>
      <CardFooter user={user} />
    </div>
  );
}

function CardTop({ recap }: { recap: YearInBooks }) {
  const t = useTranslations("YearInBooks");

  return (
    <div className="flex items-start justify-between gap-3">
      <div>
        <p className="text-[10px] font-semibold tracking-[0.2em] text-highlight-text uppercase">
          {t("card.yearInBooks")}
        </p>
        <p className="mt-1 font-display text-[40px] leading-none font-extrabold tracking-[-0.045em]">
          {recap.year}
        </p>
      </div>
      {recap.isCurrentYear && (
        <SoFarSticker label={t("soFar")} className="mt-1 rotate-6 text-sm" />
      )}
    </div>
  );
}

function CardFooter({ user }: { user: User }) {
  const t = useTranslations("Common");

  return (
    <div className="flex items-end justify-between gap-3 border-t border-foreground/15 pt-3 text-[11px]">
      <div className="min-w-0">
        <p className="truncate font-semibold">{user.displayName}</p>
        <p className="truncate text-muted-foreground">@{user.username}</p>
      </div>
      <p className="font-display text-sm font-extrabold tracking-[-0.03em]">
        {t("brand")}
      </p>
    </div>
  );
}

function SummaryBody({ recap }: { recap: YearInBooks }) {
  const t = useTranslations("YearInBooks");
  const format = useFormatter();
  const fan = recap.books.slice(-5);

  return (
    <>
      <div className="mt-6">
        <p className="font-display text-[104px] leading-[0.85] font-extrabold tracking-[-0.06em] text-highlight tabular-nums">
          {format.number(recap.booksRead)}
        </p>
        <p className="mt-1 text-lg font-semibold">
          {t("card.books", { count: recap.booksRead })}
        </p>
      </div>
      <dl className="mt-5 grid grid-cols-2 gap-3">
        <CardStat label={t("card.pages")}>
          {format.number(recap.pagesRead)}
        </CardStat>
        {recap.averageRating !== null && (
          <CardStat label={t("card.avgRating")}>
            {format.number(recap.averageRating, {
              minimumFractionDigits: 1,
              maximumFractionDigits: 1,
            })}
          </CardStat>
        )}
      </dl>
      <div aria-hidden className="relative mt-auto mb-7 h-24">
        {fan.map(({ book }, i) => {
          const offset = i - (fan.length - 1) / 2;
          return (
            <BookCover
              key={book.id}
              book={book}
              className="absolute bottom-0 left-1/2 w-[64px] rounded-[4px] shadow-lg ring-1 ring-black/10"
              style={{
                transform: `translateX(calc(-50% + ${offset * 40}px)) rotate(${offset * 6}deg) translateY(${Math.abs(offset) * 6}px)`,
                zIndex: 10 - Math.abs(offset),
              }}
            />
          );
        })}
      </div>
    </>
  );
}

function CardStat({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col-reverse rounded-lg bg-card/80 px-3 py-2.5">
      <dt className="text-[11px] text-muted-foreground">{label}</dt>
      <dd className="font-display text-2xl leading-tight font-bold tracking-[-0.03em] tabular-nums">
        {children}
      </dd>
    </div>
  );
}

function FavoritesBody({ recap }: { recap: YearInBooks }) {
  const t = useTranslations();
  const best = recap.topRated[0];
  const genre = recap.topGenres[0]?.genre;
  const mood = recap.topMoods[0]?.mood;

  return (
    <>
      {best && (
        <div className="mt-4 flex flex-col items-center text-center">
          <p className="text-[11px] font-semibold tracking-[0.16em] text-muted-foreground uppercase">
            {t("YearInBooks.card.highestRated")}
          </p>
          <BookCover
            book={best.book}
            className="mt-3 w-[104px] -rotate-3 rounded-md shadow-[0_20px_40px_-16px_var(--glow)] ring-1 ring-black/10"
            style={{ "--glow": best.book.cover.background } as CSSProperties}
          />
          <p className="mt-4 line-clamp-2 font-display text-lg leading-tight font-bold tracking-[-0.02em]">
            {best.book.title}
          </p>
          <StarRating
            value={best.entry.rating!}
            className="mt-1.5 text-xs text-highlight"
            starClassName="size-3.5"
          />
        </div>
      )}
      <div className="mt-auto mb-5 flex flex-wrap justify-center gap-2">
        {genre && (
          <Chip label={t("YearInBooks.card.topGenre")} tilt="-rotate-2">
            {t(`Genres.${genre}`)}
          </Chip>
        )}
        {mood && (
          <Chip label={t("YearInBooks.card.topMood")} tilt="rotate-2">
            {t(`Moods.${mood}`)}
          </Chip>
        )}
      </div>
    </>
  );
}

function Chip({
  label,
  tilt,
  children,
}: {
  label: string;
  tilt: string;
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        "rounded-xl border-2 border-foreground bg-card px-3 py-1.5 text-left shadow-[3px_3px_0_var(--color-foreground)]",
        tilt,
      )}
    >
      <p className="text-[9px] font-semibold tracking-[0.14em] text-muted-foreground uppercase">
        {label}
      </p>
      <p className="font-display text-sm font-bold">{children}</p>
    </div>
  );
}

function CoversBody({ recap }: { recap: YearInBooks }) {
  const t = useTranslations("YearInBooks");
  const extra = recap.books.length - COVER_GRID;
  const shown = recap.books.slice(0, extra > 0 ? COVER_GRID - 1 : COVER_GRID);

  return (
    <>
      <p className="mt-2 text-sm font-semibold">
        {t("card.allCovers", { count: recap.booksRead })}
      </p>
      <div className="my-auto grid grid-cols-4 gap-2 py-4">
        {shown.map(({ book }) => (
          <BookCover
            key={book.id}
            book={book}
            className="rounded-[3px] ring-1 ring-black/10"
          />
        ))}
        {extra > 0 && (
          <div className="flex aspect-[2/3] items-center justify-center rounded-[3px] bg-card font-display text-lg font-bold">
            {t("card.moreCovers", { count: extra + 1 })}
          </div>
        )}
      </div>
    </>
  );
}
