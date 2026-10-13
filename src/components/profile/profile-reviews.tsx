import { useFormatter, useTranslations } from "next-intl";
import type { Book, Review } from "@/types";
import { LikeButton } from "@/components/book/like-button";
import { SpoilerText } from "@/components/book/spoiler-text";
import { BookCover } from "@/components/book-cover";
import { StarRating } from "@/components/star-rating";
import { Link } from "@/i18n/navigation";
import { focusRing } from "@/lib/styles";
import { cn } from "@/lib/utils";

type ProfileReviewsProps = {
  reviews: Review[];
  name: string;
  books: Book[];
};

/** The reader's latest reviews, each with the book it is about. */
export function ProfileReviews({ reviews, name, books }: ProfileReviewsProps) {
  const t = useTranslations("Profile");

  if (reviews.length === 0) {
    return (
      <p className="rounded-xl border border-dashed border-border p-6 text-center text-sm text-muted-foreground">
        {t("noReviews", { name })}
      </p>
    );
  }

  return (
    <ul className="divide-y divide-border border-y border-border">
      {reviews.map((review) => (
        <li key={review.id}>
          <ProfileReviewCard review={review} name={name} books={books} />
        </li>
      ))}
    </ul>
  );
}

function ProfileReviewCard({
  review,
  name,
  books,
}: {
  review: Review;
  name: string;
  books: Book[];
}) {
  const format = useFormatter();
  const book = books.find((b) => b.id === review.bookId);
  if (!book) return null;

  const body = <p className="max-w-[65ch] leading-relaxed">{review.body}</p>;

  return (
    <article className="flex gap-4 py-5 md:gap-5">
      <Link
        href={`/book/${book.slug}`}
        tabIndex={-1}
        aria-hidden
        className="group w-16 shrink-0 md:w-20"
      >
        <BookCover
          book={book}
          className="rounded-[4px] ring-1 ring-foreground/10 transition-transform motion-safe:group-hover:-translate-y-0.5"
        />
      </Link>
      <div className="min-w-0 flex-1">
        <header>
          <h3 className="font-display text-lg leading-tight font-bold tracking-[-0.02em]">
            <Link
              href={`/book/${book.slug}`}
              className={cn("rounded-sm hover:underline", focusRing)}
            >
              {book.title}
            </Link>
          </h3>
          <p className="text-sm text-muted-foreground">
            {book.authors.join(", ")}
          </p>
        </header>
        <div className="mt-1.5 flex flex-wrap items-center gap-x-3 text-xs text-muted-foreground">
          <StarRating
            value={review.rating}
            className="text-highlight"
            starClassName="size-3"
          />
          <time dateTime={review.createdAt}>
            {format.dateTime(new Date(review.createdAt), {
              dateStyle: "medium",
              timeZone: "UTC",
            })}
          </time>
        </div>
        {review.hasSpoilers ? (
          <SpoilerText>{body}</SpoilerText>
        ) : (
          <div className="mt-3">{body}</div>
        )}
        <div className="mt-2 -ml-3">
          <LikeButton likes={review.likes} name={name} />
        </div>
      </div>
    </article>
  );
}
