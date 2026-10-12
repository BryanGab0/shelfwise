import { useTranslations } from "next-intl";
import type { CSSProperties } from "react";
import type { Book } from "@data/books";
import { cn } from "@/lib/utils";

type BookCoverProps = {
  book: Book;
  className?: string;
  style?: CSSProperties;
};

/**
 * Placeholder cover drawn from the book's palette. Text scales with the
 * cover width through container query units.
 */
export function BookCover({ book, className, style }: BookCoverProps) {
  const t = useTranslations("Common");
  const { background, foreground, accent, motif } = book.cover;
  const author = book.authors.join(", ");

  return (
    <div
      role="img"
      aria-label={t("coverAlt", { title: book.title, author })}
      className={cn(
        "@container relative aspect-[2/3] overflow-hidden select-none",
        className,
      )}
      style={{ ...style, backgroundColor: background, color: foreground }}
    >
      <CoverMotif motif={motif} accent={accent} />
      <div
        aria-hidden
        className="relative flex h-full flex-col justify-between p-[9cqw]"
      >
        <p className="line-clamp-5 font-display text-[12.5cqw] leading-[1.02] font-bold tracking-tight text-balance">
          {book.title}
        </p>
        <p className="text-[7.5cqw] leading-tight font-medium opacity-85">
          {author}
        </p>
      </div>
    </div>
  );
}

function CoverMotif({
  motif,
  accent,
}: {
  motif: Book["cover"]["motif"];
  accent: string;
}) {
  switch (motif) {
    case "band":
      return (
        <div
          className="absolute inset-x-0 top-[58%] h-[14%]"
          style={{ backgroundColor: accent }}
        />
      );
    case "circle":
      return (
        <div
          className="absolute -right-[18%] bottom-[16%] aspect-square w-[78%] rounded-full opacity-90"
          style={{ backgroundColor: accent }}
        />
      );
    case "stripes":
      return (
        <div
          className="absolute inset-x-0 bottom-0 h-[42%] opacity-80"
          style={{
            backgroundImage: `repeating-linear-gradient(-45deg, ${accent} 0 6%, transparent 6% 12%)`,
          }}
        />
      );
    case "frame":
      return (
        <div
          className="absolute inset-[5%] border-[1.5cqw]"
          style={{ borderColor: accent }}
        />
      );
    default:
      return (
        <div
          className="absolute bottom-[24%] left-[9%] h-[1.6%] w-[30%]"
          style={{ backgroundColor: accent }}
        />
      );
  }
}
