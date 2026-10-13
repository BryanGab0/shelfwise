import { Sparkles } from "lucide-react";
import { useFormatter, useTranslations } from "next-intl";
import type { Review } from "@data/reviews";
import { getUser } from "@data/users";
import { StarRating } from "@/components/star-rating";
import { focusRing } from "@/lib/styles";
import { cn } from "@/lib/utils";
import { LikeButton } from "./like-button";
import { SpoilerText } from "./spoiler-text";

export function ReviewList({ reviews }: { reviews: Review[] }) {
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
              <ReviewCard review={review} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function ReviewCard({ review }: { review: Review }) {
  const t = useTranslations("Book");
  const format = useFormatter();
  const user = getUser(review.userId);
  if (!user) return null;

  const initials = user.displayName
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2);
  const body = <p className="leading-relaxed">{review.body}</p>;

  return (
    <article className="flex gap-3 py-5">
      <span
        aria-hidden
        className="flex size-10 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white"
        style={{ backgroundColor: user.avatarColor }}
      >
        {initials}
      </span>
      <div className="min-w-0 flex-1">
        <header className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <h3 className="font-semibold">{user.displayName}</h3>
          {user.isPlus && (
            <span
              title={t("plusBadgeLabel")}
              className="inline-flex items-center gap-1 rounded-full bg-highlight/20 px-2 py-0.5 text-[11px] font-bold tracking-wide text-foreground uppercase"
            >
              <Sparkles aria-hidden className="size-3 text-highlight" />
              <span aria-hidden>{t("plusBadge")}</span>
              <span className="sr-only">{t("plusBadgeLabel")}</span>
            </span>
          )}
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
