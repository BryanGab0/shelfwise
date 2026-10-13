import type { Metadata } from "next";
import { hasLocale, useFormatter, useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { type Book } from "@/types";
import { BookHero, CoverGlow } from "@/components/book/book-hero";
import { RatingBreakdown } from "@/components/book/rating-breakdown";
import { ReviewList } from "@/components/book/review-list";
import { BookRail } from "@/components/home/book-rail";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { routing } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { container, focusRing } from "@/lib/styles";
import { cn } from "@/lib/utils";
import {
  getBookBySlug,
  getBookSlugs,
  getRatingDistribution,
  getReviewsForBook,
  getSimilarBooks,
  getUsersByIds,
} from "@/server/queries";

export async function generateStaticParams() {
  const slugs = await getBookSlugs();
  return routing.locales.flatMap((locale) =>
    slugs.map((slug) => ({ locale, slug })),
  );
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/book/[slug]">): Promise<Metadata> {
  const { locale, slug } = await params;
  const book = await getBookBySlug(slug);
  if (!hasLocale(routing.locales, locale) || !book) notFound();
  const t = await getTranslations({ locale, namespace: "Book" });

  return {
    title: t("metaTitle", {
      title: book.title,
      author: book.authors.join(", "),
    }),
    description: book.description,
  };
}

export default async function BookPage({
  params,
}: PageProps<"/[locale]/book/[slug]">) {
  const { locale, slug } = await params;
  const book = await getBookBySlug(slug);
  if (!hasLocale(routing.locales, locale) || !book) notFound();
  setRequestLocale(locale);
  const [t, distribution, reviews, similar] = await Promise.all([
    getTranslations("Book"),
    getRatingDistribution(book),
    getReviewsForBook(book.id),
    getSimilarBooks(book),
  ]);
  const readers = await getUsersByIds([
    ...new Set(reviews.map((r) => r.userId)),
  ]);

  return (
    <>
      <SiteHeader />
      <main className="relative isolate">
        <CoverGlow book={book} />
        <BookHero book={book} />
        <div
          className={cn(
            container,
            "grid gap-12 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-x-16",
          )}
        >
          <div className="space-y-12">
            <section aria-labelledby="synopsis-heading">
              <SubHeading id="synopsis-heading">{t("synopsis")}</SubHeading>
              <p className="mt-3 max-w-[65ch] text-lg leading-relaxed">
                {book.description}
              </p>
            </section>
            <BookMoods book={book} />
          </div>
          <aside className="space-y-10 lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <div className="rounded-xl border border-border bg-card p-5">
              <RatingBreakdown book={book} distribution={distribution} />
            </div>
            <BookDetails book={book} />
          </aside>
          <ReviewList reviews={reviews} readers={readers} />
        </div>
        <BookRail
          id="similar"
          title={t("similar")}
          hint={t("similarHint", { title: book.title })}
          books={similar}
        />
      </main>
      <SiteFooter />
    </>
  );
}

function SubHeading({ id, children }: { id: string; children: string }) {
  return (
    <h2 id={id} className="font-display text-xl font-bold tracking-[-0.02em]">
      {children}
    </h2>
  );
}

function BookMoods({ book }: { book: Book }) {
  const t = useTranslations();

  return (
    <section aria-labelledby="moods-heading">
      <SubHeading id="moods-heading">{t("Book.moods")}</SubHeading>
      <p className="mt-1 text-sm text-muted-foreground">
        {t("Book.moodsHint")}
      </p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {book.moods.map((mood) => (
          <li key={mood}>
            <Link
              href={`/mood/${mood}`}
              className={cn(
                "inline-flex h-10 items-center rounded-full border border-border bg-card px-4 text-sm font-medium hover:border-primary",
                focusRing,
              )}
            >
              {t(`Moods.${mood}`)}
            </Link>
          </li>
        ))}
        <li className="inline-flex h-10 items-center gap-1.5 rounded-full bg-muted px-4 text-sm">
          <span className="text-muted-foreground">{t("Book.pace")}</span>
          <span className="font-semibold">{t(`Book.paces.${book.pace}`)}</span>
        </li>
      </ul>
    </section>
  );
}

function BookDetails({ book }: { book: Book }) {
  const t = useTranslations();
  const format = useFormatter();
  const rows = [
    [t("Book.publisher"), book.publisher],
    [
      t("Book.published"),
      format.dateTime(new Date(book.publishedDate), {
        dateStyle: "long",
        timeZone: "UTC",
      }),
    ],
    [t("Book.pages"), format.number(book.pageCount)],
    [t("Book.isbn"), book.industryIdentifiers[0].identifier],
    [
      t("Book.genres"),
      <span key="genres" className="inline-flex flex-wrap justify-end gap-x-1">
        {book.categories.map((g, i) => (
          <span key={g}>
            <Link
              href={`/genre/${g}`}
              className={cn("text-primary hover:underline", focusRing)}
            >
              {t(`Genres.${g}`)}
            </Link>
            {i < book.categories.length - 1 && ","}
          </span>
        ))}
      </span>,
    ],
  ];

  return (
    <section aria-labelledby="details-heading">
      <SubHeading id="details-heading">{t("Book.details")}</SubHeading>
      <dl className="mt-3 divide-y divide-border text-sm">
        {rows.map(([label, value]) => (
          <div
            key={String(label)}
            className="flex justify-between gap-4 py-2.5"
          >
            <dt className="text-muted-foreground">{label}</dt>
            <dd className="text-right font-medium tabular-nums">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
