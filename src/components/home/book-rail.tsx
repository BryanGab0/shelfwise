import type { Book } from "@data/books";
import { BookCard } from "@/components/book-card";
import { container } from "@/lib/styles";
import { cn } from "@/lib/utils";
import { SectionHeading } from "./section-heading";

type BookRailProps = {
  id: string;
  title: string;
  hint: string;
  books: Book[];
  /** Shows the position as a large outlined number behind each cover. */
  ranked?: boolean;
  /** Route of the "See all" link next to the heading; hidden when omitted. */
  seeAllHref?: string;
};

export function BookRail({
  id,
  title,
  hint,
  books,
  ranked = false,
  seeAllHref,
}: BookRailProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="scroll-mt-20 pt-16 md:pt-24"
    >
      <div className={container}>
        <SectionHeading
          id={`${id}-heading`}
          title={title}
          hint={hint}
          seeAllHref={seeAllHref}
        />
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
            <BookCard
              book={book}
              rank={ranked ? i + 1 : undefined}
              className="w-32 md:w-40"
            />
          </li>
        ))}
      </ol>
    </section>
  );
}
