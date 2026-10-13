import type { Metadata } from "next";
import { hasLocale, useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { use } from "react";
import { getReviewsByUser } from "@data/reviews";
import { books } from "@data/books";
import { getUserByUsername, users, viewerId } from "@data/users";
import { SectionHeading } from "@/components/home/section-heading";
import { ProfileHeader } from "@/components/profile/profile-header";
import { ProfileReviews } from "@/components/profile/profile-reviews";
import { ReadingStats } from "@/components/profile/reading-stats";
import { ShelfPreview } from "@/components/profile/shelf-preview";
import { YearInBooksLink } from "@/components/profile/year-in-books-link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { routing } from "@/i18n/routing";
import { getReadingStats, getUserShelves } from "@/lib/profile";
import { container } from "@/lib/styles";
import { currentYear, firstName } from "@/lib/year-in-books";

/** Reviews shown on the profile; the full list gets its own page later. */
const RECENT_REVIEWS = 5;

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    users.map((user) => ({ locale, username: user.username })),
  );
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/u/[username]">): Promise<Metadata> {
  const { locale, username } = await params;
  const user = getUserByUsername(decodeURIComponent(username));
  if (!hasLocale(routing.locales, locale) || !user) notFound();
  const t = await getTranslations({ locale, namespace: "Profile" });

  return {
    title: t("metaTitle", { name: user.displayName, username: user.username }),
    description: t("metaDescription", { name: user.displayName }),
  };
}

export default function ProfilePage({
  params,
}: PageProps<"/[locale]/u/[username]">) {
  const { locale, username } = use(params);
  const user = getUserByUsername(decodeURIComponent(username));
  if (!hasLocale(routing.locales, locale) || !user) notFound();
  setRequestLocale(locale);
  const t = useTranslations("Profile");

  const shelves = getUserShelves(user.id);
  const stats = getReadingStats(shelves.read, user.readingGoal.year);
  const reviews = getReviewsByUser(user.id);

  return (
    <>
      <SiteHeader />
      <main className="relative isolate">
        <ProfileHeader
          user={user}
          booksRead={shelves.read.length}
          reviews={reviews.length}
          viewerId={viewerId}
        />
        <ProfileSection
          id="shelves"
          title={t("shelves")}
          hint={t("shelvesHint", { name: user.displayName })}
        >
          <ShelfPreview shelves={shelves} />
        </ProfileSection>
        <ProfileSection
          id="stats"
          title={t("stats", { year: user.readingGoal.year })}
          hint={t("statsHint")}
        >
          <div className="space-y-4">
            <YearInBooksLink
              username={user.username}
              name={firstName(user)}
              year={currentYear}
              covers={shelves.read
                .filter(({ entry }) =>
                  entry.finishedAt?.startsWith(`${currentYear}-`),
                )
                .map(({ book }) => book)}
            />
            <ReadingStats stats={stats} goal={user.readingGoal} />
          </div>
        </ProfileSection>
        <ProfileSection
          id="reviews"
          title={t("recentReviews")}
          hint={t("recentReviewsHint", { name: user.displayName })}
        >
          <ProfileReviews
            reviews={reviews.slice(0, RECENT_REVIEWS)}
            name={user.displayName}
            books={books}
          />
        </ProfileSection>
      </main>
      <SiteFooter />
    </>
  );
}

function ProfileSection({
  id,
  title,
  hint,
  children,
}: {
  id: string;
  title: string;
  hint: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`${container} scroll-mt-20 pt-16 md:pt-24`}
    >
      <SectionHeading id={`${id}-heading`} title={title} hint={hint} />
      {children}
    </section>
  );
}
