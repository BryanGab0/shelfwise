import { useFormatter, useTranslations } from "next-intl";
import type { Review, User } from "@/types";
import { PlusBadge } from "@/components/plus-badge";
import { StarRating } from "@/components/star-rating";
import { UserAvatar } from "@/components/user-avatar";
import { Link } from "@/i18n/navigation";
import { focusRing } from "@/lib/styles";
import { cn } from "@/lib/utils";
import { LikeButton } from "./like-button";
import { SpoilerText } from "./spoiler-text";

export function ReviewList({
  reviews,
  readers,
}: {
  reviews: Review[];
  readers: User[];
}) {
  const t = useTranslations("Book");

  return (
    <section aria-labelledby="reviews-heading">
      <div className="mb-5 flex items-end justify-between gap-4">
        <div>
          <h2
            id="reviews-heading"
            className="font-display text-[28px] leading-tight font-bold tracking-[-0.025em]"
          >
            {t("reviews")}
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {t("reviewsCount", { count: reviews.length })}
          </p>
        </div>
        <button
          type="button"
          className={cn(
            "h-10 shrink-0 rounded-full border border-border px-4 text-sm font-semibold hover:border-primary hover:bg-muted",
            focusRing,
          )}
        >
          {t("writeReview")}
        </button>
      </div>
      {reviews.length === 0 ? (
        <p className="rounded-xl border border-dashed border-border p-6 text-center text-sm text-muted-foreground">
          {t("noReviews")}
        </p>
      ) : (
        <ul className="divide-y divide-border border-y border-border">
          {reviews.map((review) => (
            <li key={review.id}>
              <ReviewCard
                review={review}
                reader={readers.find((u) => u.id === review.userId)}
              />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function ReviewCard({
  review,
  reader: user,
}: {
  review: Review;
  reader?: User;
}) {
  const format = useFormatter();
  if (!user) return null;

  const body = <p className="leading-relaxed">{review.body}</p>;

  return (
    <article className="flex gap-3 py-5">
      <UserAvatar user={user} />
      <div className="min-w-0 flex-1">
        <header className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <h3 className="font-semibold">
            <Link
              href={`/u/${user.username}`}
              className={cn("rounded-sm hover:underline", focusRing)}
            >
              {user.displayName}
            </Link>
          </h3>
          {user.isPlus && <PlusBadge />}
          <span className="text-sm text-muted-foreground">
            @{user.username}
          </span>
        </header>
        <div className="mt-1 flex flex-wrap items-center gap-x-3 text-xs text-muted-foreground">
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
          <LikeButton likes={review.likes} name={user.displayName} />
        </div>
      </div>
    </article>
  );
}
