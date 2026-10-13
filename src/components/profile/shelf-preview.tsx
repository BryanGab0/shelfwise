import { BookmarkPlus, BookOpen, Check } from "lucide-react";
import { useTranslations } from "next-intl";
import type { ShelfId } from "@data/shelves";
import { BookCover } from "@/components/book-cover";
import { StarRating } from "@/components/star-rating";
import { Link } from "@/i18n/navigation";
import type { ShelvedBook } from "@/lib/profile";
import { focusRing } from "@/lib/styles";
import { cn } from "@/lib/utils";

const shelfIcons = {
  wantToRead: BookmarkPlus,
  reading: BookOpen,
  read: Check,
} as const;

/** Covers shown per shelf before the "+N more" line. */
const PREVIEW_SIZE = 4;

type ShelfPreviewProps = {
  shelves: Record<ShelfId, ShelvedBook[]>;
};

/** The three system shelves side by side, a few covers each. */
export function ShelfPreview({ shelves }: ShelfPreviewProps) {
  return (
    <ul className="grid gap-4 lg:grid-cols-3">
      {(["wantToRead", "reading", "read"] as const).map((id) => (
        <li key={id}>
          <ShelfCard id={id} items={shelves[id]} />
        </li>
      ))}
    </ul>
  );
}

function ShelfCard({ id, items }: { id: ShelfId; items: ShelvedBook[] }) {
  const t = useTranslations();
  const Icon = shelfIcons[id];
  const preview = items.slice(0, id === "reading" ? 2 : PREVIEW_SIZE);
  const more = items.length - preview.length;

  return (
    <section
      aria-labelledby={`shelf-${id}`}
      className="flex h-full flex-col rounded-xl border border-border bg-card p-4 md:p-5"
    >
      <header className="mb-4 flex items-center gap-2">
        <Icon aria-hidden className="size-4 text-highlight" />
        <h3 id={`shelf-${id}`} className="font-semibold">
          {t(`Book.shelf.${id}`)}
        </h3>
        <span className="ml-auto text-sm text-muted-foreground tabular-nums">
          {t("Common.bookCount", { count: items.length })}
        </span>
      </header>
      {items.length === 0 ? (
        <p className="flex-1 rounded-lg border border-dashed border-border p-4 text-center text-sm text-muted-foreground">
          {t("Profile.emptyShelf")}
        </p>
      ) : id === "reading" ? (
        <ul className="space-y-4">
          {preview.map((item) => (
            <li key={item.book.id}>
              <ReadingItem item={item} />
            </li>
          ))}
        </ul>
      ) : (
        <ul className="grid grid-cols-4 gap-2.5">
          {preview.map(({ book, entry }) => (
            <li key={book.id}>
              <CoverLink book={book} />
              {entry.rating !== undefined && (
                <StarRating
                  value={entry.rating}
                  showValue={false}
                  className="mt-1.5 text-highlight"
                  starClassName="size-2.5"
                />
              )}
            </li>
          ))}
        </ul>
      )}
      {more > 0 && (
        <p className="mt-auto pt-3 text-xs font-medium text-muted-foreground">
          {t("Profile.moreOnShelf", { count: more })}
        </p>
      )}
    </section>
  );
}

function CoverLink({ book }: { book: ShelvedBook["book"] }) {
  return (
    <Link
      href={`/book/${book.slug}`}
      className={cn("group block rounded-[4px]", focusRing)}
    >
      <BookCover
        book={book}
        className="rounded-[4px] ring-1 ring-foreground/10 transition-transform motion-safe:group-hover:-translate-y-0.5"
      />
    </Link>
  );
}

function ReadingItem({ item: { book, entry } }: { item: ShelvedBook }) {
  const t = useTranslations("Profile");
  const page = entry.currentPage ?? 0;
  const percent = page / book.pageCount;

  return (
    <div className="flex items-center gap-3">
      <div className="w-14 shrink-0">
        <CoverLink book={book} />
      </div>
      <div className="min-w-0 flex-1">
        <p className="line-clamp-1 text-sm font-semibold">{book.title}</p>
        <p className="line-clamp-1 text-xs text-muted-foreground">
          {book.authors.join(", ")}
        </p>
        <div
          role="progressbar"
          aria-label={book.title}
          aria-valuemin={0}
          aria-valuemax={book.pageCount}
          aria-valuenow={page}
          aria-valuetext={t("progress", { page, total: book.pageCount })}
          className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted"
        >
          <div
            className="h-full rounded-full bg-primary"
            style={{ width: `${percent * 100}%` }}
          />
        </div>
        <p
          aria-hidden
          className="mt-1 flex justify-between gap-2 text-xs text-muted-foreground tabular-nums"
        >
          <span>{t("progress", { page, total: book.pageCount })}</span>
          <span>{t("progressLabel", { percent })}</span>
        </p>
      </div>
    </div>
  );
}
