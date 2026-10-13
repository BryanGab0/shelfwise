import {
  BookCheck,
  BookOpen,
  BookmarkPlus,
  PenLine,
  Star,
  type LucideIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import type { ReactNode } from "react";
import { LikeButton } from "@/components/book/like-button";
import { SpoilerText } from "@/components/book/spoiler-text";
import { BookCover } from "@/components/book-cover";
import { StarRating } from "@/components/star-rating";
import { UserAvatar } from "@/components/user-avatar";
import { Link } from "@/i18n/navigation";
import type { ActivityGroup, ActivityItem, ActivityType } from "@/lib/feed";
import { focusRing } from "@/lib/styles";
import { cn } from "@/lib/utils";

const icons: Record<ActivityType, LucideIcon> = {
  reviewed: PenLine,
  rated: Star,
  finished: BookCheck,
  started: BookOpen,
  shelved: BookmarkPlus,
};

const inlineLink = cn("rounded-sm font-semibold hover:underline", focusRing);

/** One entry of the feed: a reader's activity of one type on one day. */
export function ActivityCard({ group }: { group: ActivityGroup }) {
  const t = useTranslations("Feed.activity");
  const { user, type, items } = group;
  const many = items.length > 1;
  const Icon = icons[type];

  const sentence = t.rich(many ? `${type}Many` : type, {
    name: user.displayName,
    title: items[0].book.title,
    count: items.length,
    user: (chunks: ReactNode) => (
      <Link href={`/u/${user.username}`} className={inlineLink}>
        {chunks}
      </Link>
    ),
    book: (chunks: ReactNode) => (
      <Link href={`/book/${items[0].book.slug}`} className={inlineLink}>
        {chunks}
      </Link>
    ),
  });

  return (
    <article
      id={`activity-${group.id}`}
      tabIndex={-1}
      className={cn("flex gap-3 rounded-lg py-5 md:gap-4", focusRing)}
    >
      <div className="relative h-fit shrink-0">
        <UserAvatar user={user} />
        <span
          aria-hidden
          className={cn(
            "absolute -right-1 -bottom-1 flex size-5 items-center justify-center rounded-full bg-card ring-2 ring-background",
            type === "rated" ? "text-highlight" : "text-primary",
          )}
        >
          <Icon className={cn("size-3", type === "rated" && "fill-current")} />
        </span>
      </div>
      <div className="min-w-0 flex-1">
        <p className="leading-snug text-pretty">{sentence}</p>
        {type === "reviewed" ? (
          <ul className={cn(many && "divide-y divide-border")}>
            {items.map((item) => (
              <li key={item.book.id}>
                <ReviewItem
                  item={item}
                  name={user.displayName}
                  showTitle={many}
                />
              </li>
            ))}
          </ul>
        ) : many ? (
          <BookGrid items={items} />
        ) : (
          <SingleBook item={items[0]} />
        )}
      </div>
    </article>
  );
}

/** Small cover that repeats the linked title, so it is hidden from assistive tech. */
function CoverLink({
  item,
  className,
}: {
  item: ActivityItem;
  className?: string;
}) {
  return (
    <Link
      href={`/book/${item.book.slug}`}
      tabIndex={-1}
      aria-hidden
      className={cn("group block shrink-0", className)}
    >
      <BookCover
        book={item.book}
        className="rounded-[4px] ring-1 ring-foreground/10 transition-transform motion-safe:group-hover:-translate-y-0.5"
      />
    </Link>
  );
}

function Stars({ rating }: { rating?: number }) {
  if (rating === undefined) return null;
  return (
    <StarRating
      value={rating}
      className="text-xs text-highlight"
      starClassName="size-3"
    />
  );
}

function SingleBook({ item }: { item: ActivityItem }) {
  return (
    <div className="mt-3 flex items-center gap-3">
      <CoverLink item={item} className="w-14 md:w-16" />
      <div className="min-w-0">
        <p className="text-sm text-muted-foreground">
          {item.book.authors.join(", ")}
        </p>
        <div className="mt-1">
          <Stars rating={item.rating} />
        </div>
      </div>
    </div>
  );
}

function BookGrid({ items }: { items: ActivityItem[] }) {
  return (
    <ul className="mt-3 grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-5">
      {items.map((item) => (
        <li key={item.book.id}>
          <Link
            href={`/book/${item.book.slug}`}
            className={cn("group block rounded-[4px]", focusRing)}
          >
            <BookCover
              book={item.book}
              className="rounded-[4px] ring-1 ring-foreground/10 transition-transform motion-safe:group-hover:-translate-y-0.5"
            />
            <span className="mt-2 line-clamp-2 text-xs leading-snug font-semibold group-hover:underline">
              {item.book.title}
            </span>
          </Link>
          <div className="mt-1">
            <Stars rating={item.rating} />
          </div>
        </li>
      ))}
    </ul>
  );
}

function ReviewItem({
  item,
  name,
  showTitle,
}: {
  item: ActivityItem;
  name: string;
  showTitle: boolean;
}) {
  const { book, review } = item;
  if (!review) return null;
  const body = <p className="max-w-[65ch] leading-relaxed">{review.body}</p>;

  return (
    <div className="mt-3 flex gap-3 pb-1 md:gap-4">
      <CoverLink item={item} className="w-14 md:w-16" />
      <div className="min-w-0 flex-1">
        {showTitle && (
          <h3 className="font-display leading-tight font-bold tracking-[-0.02em]">
            <Link href={`/book/${book.slug}`} className={inlineLink}>
              {book.title}
            </Link>
          </h3>
        )}
        <Stars rating={review.rating} />
        {review.hasSpoilers ? (
          <SpoilerText>{body}</SpoilerText>
        ) : (
          <div className="mt-2">{body}</div>
        )}
        <div className="mt-1 -ml-3">
          <LikeButton likes={review.likes} name={name} />
        </div>
      </div>
    </div>
  );
}
