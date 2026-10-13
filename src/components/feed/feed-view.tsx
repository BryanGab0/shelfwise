"use client";

import { Rss } from "lucide-react";
import { useFormatter, useTranslations } from "next-intl";
import { useMemo, useState } from "react";
import { Link } from "@/i18n/navigation";
import { getFeed, getSuggestedReaders, type ActivityGroup } from "@/lib/feed";
import { useSession } from "@/lib/session";
import { focusRing } from "@/lib/styles";
import { cn } from "@/lib/utils";
import { ActivityCard } from "./activity-card";
import { ReaderSuggestions } from "./reader-suggestions";

/** Activity entries shown at first and added by each "Show more". */
const PAGE_SIZE = 10;
const FEED_START_ID = "feed-start";

const primaryButton =
  "inline-flex h-11 items-center justify-center rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground hover:opacity-90";
const outlineButton =
  "inline-flex h-11 items-center justify-center rounded-full border border-border px-6 text-sm font-semibold hover:bg-muted";

/** Feed for the simulated session: signed out, empty, or the activity list. */
export function FeedView({ viewerId }: { viewerId: string }) {
  const session = useSession();
  // Stays on the empty state after the first follow, so the reader can pick
  // several people before moving on.
  const [picking, setPicking] = useState(false);

  if (session.status === "loading") return <FeedSkeleton />;
  if (session.status === "signedOut") return <SignedOut />;

  const { following } = session;
  if (following.length === 0 || picking) {
    return (
      <EmptyFeed
        following={following}
        viewerId={viewerId}
        onFollow={() => setPicking(true)}
        onDone={() => {
          setPicking(false);
          requestAnimationFrame(() =>
            document.getElementById(FEED_START_ID)?.focus(),
          );
        }}
      />
    );
  }

  return <ActivityFeed following={following} viewerId={viewerId} />;
}

function ActivityFeed({
  following,
  viewerId,
}: {
  following: string[];
  viewerId: string;
}) {
  const t = useTranslations("Feed");
  const groups = useMemo(() => getFeed(following), [following]);
  // Kept from the first render so a followed reader doesn't vanish from the list.
  const [suggested] = useState(() => getSuggestedReaders(following, viewerId));
  const [visible, setVisible] = useState(PAGE_SIZE);

  const shown = groups.slice(0, visible);
  const days = groupByDay(shown);

  function showMore() {
    const firstNew = groups[visible];
    setVisible(visible + PAGE_SIZE);
    requestAnimationFrame(() =>
      document.getElementById(`activity-${firstNew?.id}`)?.focus(),
    );
  }

  return (
    <div className="grid gap-16 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-12">
      <div className="max-w-2xl min-w-0">
        {groups.length === 0 ? (
          <p
            id={FEED_START_ID}
            tabIndex={-1}
            className={cn(
              "rounded-xl border border-dashed border-border p-6 text-center text-sm text-muted-foreground",
              focusRing,
            )}
          >
            {t("noActivity")}
          </p>
        ) : (
          <>
            {days.map(({ date, groups: dayGroups }, i) => (
              <section
                key={date}
                aria-labelledby={`day-${date}`}
                className={cn(i > 0 && "mt-8")}
              >
                <DayHeading
                  id={`day-${date}`}
                  date={date}
                  focusId={i === 0 ? FEED_START_ID : undefined}
                />
                <ul className="divide-y divide-border border-b border-border">
                  {dayGroups.map((group) => (
                    <li key={group.id}>
                      <ActivityCard group={group} />
                    </li>
                  ))}
                </ul>
              </section>
            ))}
            <div className="mt-8 text-center">
              {visible < groups.length ? (
                <button
                  type="button"
                  onClick={showMore}
                  className={cn(outlineButton, focusRing)}
                >
                  {t("showMore")}
                </button>
              ) : (
                <p className="text-sm text-muted-foreground">{t("caughtUp")}</p>
              )}
            </div>
          </>
        )}
      </div>
      <aside aria-labelledby="suggestions-heading" className="lg:pt-1">
        <div className="lg:sticky lg:top-24">
          <h2
            id="suggestions-heading"
            className="font-display text-xl font-bold tracking-[-0.02em]"
          >
            {t("suggestionsTitle")}
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {t("suggestionsHint")}
          </p>
          {suggested.length > 0 ? (
            <div className="mt-3">
              <ReaderSuggestions readers={suggested} following={following} />
            </div>
          ) : (
            <p className="mt-4 text-sm text-muted-foreground">
              {t("noSuggestions")}
            </p>
          )}
          <Link
            href="/search"
            className={cn(
              "mt-4 inline-block rounded-sm text-sm font-semibold text-primary hover:underline",
              focusRing,
            )}
          >
            {t("findReaders")}
          </Link>
        </div>
      </aside>
    </div>
  );
}

function groupByDay(groups: ActivityGroup[]) {
  const days: { date: string; groups: ActivityGroup[] }[] = [];
  for (const group of groups) {
    const last = days.at(-1);
    if (last?.date === group.date) last.groups.push(group);
    else days.push({ date: group.date, groups: [group] });
  }
  return days;
}

function localDay(offset = 0) {
  const d = new Date();
  d.setDate(d.getDate() - offset);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

function DayHeading({
  id,
  date,
  focusId,
}: {
  id: string;
  date: string;
  focusId?: string;
}) {
  const t = useTranslations("Feed");
  const format = useFormatter();
  // Rendered on the client only, so "today" is the reader's own day.
  const label =
    date === localDay()
      ? t("today")
      : date === localDay(1)
        ? t("yesterday")
        : format.dateTime(new Date(`${date}T00:00:00Z`), {
            weekday: "long",
            month: "long",
            day: "numeric",
            timeZone: "UTC",
          });

  return (
    <h2
      id={id}
      className="border-b border-border pb-2 text-xs font-bold tracking-[0.08em] text-muted-foreground uppercase"
    >
      <span
        id={focusId}
        tabIndex={focusId ? -1 : undefined}
        className={cn("rounded-sm", focusRing)}
      >
        {label}
      </span>
    </h2>
  );
}

function EmptyFeed({
  following,
  viewerId,
  onFollow,
  onDone,
}: {
  following: string[];
  viewerId: string;
  onFollow: () => void;
  onDone: () => void;
}) {
  const t = useTranslations("Feed");
  // Kept from the first render so followed readers stay in place.
  const [readers] = useState(() => getSuggestedReaders(following, viewerId));

  return (
    <section aria-labelledby="empty-feed-title" className="max-w-3xl">
      <div className="flex size-12 items-center justify-center rounded-full bg-muted text-highlight">
        <Rss aria-hidden className="size-6" />
      </div>
      <h2
        id="empty-feed-title"
        className="mt-5 font-display text-[28px] leading-tight font-bold tracking-[-0.025em]"
      >
        {t("emptyTitle")}
      </h2>
      <p className="mt-2 max-w-xl text-muted-foreground">{t("emptyBody")}</p>
      <div className="mt-8">
        <ReaderSuggestions
          readers={readers}
          following={following}
          layout="grid"
          onFollow={onFollow}
        />
      </div>
      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
        {following.length > 0 && (
          <button
            type="button"
            onClick={onDone}
            className={cn(primaryButton, focusRing)}
          >
            {t("showFeed")}
          </button>
        )}
        <p className="text-sm text-muted-foreground">
          {t("emptyFollowing", { count: following.length })}
        </p>
      </div>
      <Link
        href="/search"
        className={cn(
          "mt-6 inline-block rounded-sm text-sm font-semibold text-primary hover:underline",
          focusRing,
        )}
      >
        {t("findReaders")}
      </Link>
    </section>
  );
}

function SignedOut() {
  const t = useTranslations();

  return (
    <section
      aria-labelledby="signed-out-title"
      className="max-w-xl rounded-2xl border border-border bg-card p-6 md:p-8"
    >
      <h2
        id="signed-out-title"
        className="font-display text-[28px] leading-tight font-bold tracking-[-0.025em]"
      >
        {t("Feed.signedOutTitle")}
      </h2>
      <p className="mt-2 text-muted-foreground">{t("Feed.signedOutBody")}</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link href="/sign-in" className={cn(primaryButton, focusRing)}>
          {t("Common.signIn")}
        </Link>
        <Link href="/sign-up" className={cn(outlineButton, focusRing)}>
          {t("Common.signUp")}
        </Link>
      </div>
    </section>
  );
}

function FeedSkeleton() {
  const t = useTranslations("Feed");

  return (
    <div aria-busy className="max-w-2xl">
      <p role="status" className="sr-only">
        {t("loading")}
      </p>
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          aria-hidden
          className="flex gap-3 border-b border-border py-5 motion-safe:animate-pulse"
        >
          <div className="size-10 shrink-0 rounded-full bg-muted" />
          <div className="flex-1">
            <div className="h-4 w-2/3 rounded bg-muted" />
            <div className="mt-3 h-20 w-14 rounded bg-muted" />
          </div>
        </div>
      ))}
    </div>
  );
}
