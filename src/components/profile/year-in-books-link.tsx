import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import type { CSSProperties } from "react";
import type { Book } from "@data/books";
import { BookCover } from "@/components/book-cover";
import { Link } from "@/i18n/navigation";
import { focusRing } from "@/lib/styles";
import { cn } from "@/lib/utils";

type YearInBooksLinkProps = {
  username: string;
  name: string;
  year: number;
  /** A few covers from the year, fanned on the right. */
  covers: Book[];
};

/** Banner on the profile that opens the reader's Year in Books. */
export function YearInBooksLink({
  username,
  name,
  year,
  covers,
}: YearInBooksLinkProps) {
  const t = useTranslations("Profile");

  return (
    <Link
      href={`/u/${username}/year/${year}`}
      className={cn(
        "group relative isolate flex items-center gap-4 overflow-hidden rounded-xl border border-border bg-card p-4 transition-colors hover:bg-muted/50 md:p-5",
        focusRing,
      )}
    >
      <div className="min-w-0 flex-1">
        <p className="font-display text-2xl leading-tight font-bold tracking-[-0.025em]">
          {t("yearInBooks", { year })}
        </p>
        <p className="mt-1 text-sm text-muted-foreground">
          {t("yearInBooksBody", { name })}
        </p>
        <p className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-primary">
          {t("yearInBooksCta")}
          <ArrowRight
            aria-hidden
            className="size-4 transition-transform motion-safe:group-hover:translate-x-0.5"
          />
        </p>
      </div>
      <div aria-hidden className="relative h-24 w-28 shrink-0 md:w-36">
        {covers.slice(0, 3).map((book, i) => (
          <BookCover
            key={book.id}
            book={book}
            className="absolute bottom-0 w-14 rounded-[4px] shadow-[0_12px_24px_-12px_var(--glow)] ring-1 ring-foreground/10 md:w-16"
            style={
              {
                "--glow": book.cover.background,
                right: `${i * 26}px`,
                transform: `rotate(${(i - 1) * -7}deg)`,
                zIndex: 3 - i,
              } as CSSProperties
            }
          />
        ))}
      </div>
    </Link>
  );
}
