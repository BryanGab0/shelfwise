// Domain types for the book catalog. Fields mirror the Google Books `volumeInfo`
// shape; ratings, moods, pace and weekly activity are Shelfwise community data.

export const genres = [
  "science-fiction",
  "fantasy",
  "literary-fiction",
  "contemporary",
  "historical-fiction",
  "thriller",
  "mystery",
  "romance",
  "horror",
  "memoir",
  "history",
  "self-help",
] as const;

export const moods = [
  "adventurous",
  "dark",
  "emotional",
  "funny",
  "hopeful",
  "mysterious",
  "reflective",
  "tense",
] as const;

export type Genre = (typeof genres)[number];
export type Mood = (typeof moods)[number];
export type Pace = "slow" | "medium" | "fast";
export type CoverMotif = "band" | "circle" | "stripes" | "frame" | "plain";

export type Book = {
  id: string;
  /** Unique URL slug, set once when the book enters the catalog. */
  slug: string;
  title: string;
  subtitle?: string;
  authors: string[];
  publisher: string;
  publishedDate: string;
  pageCount: number;
  language: "en";
  industryIdentifiers: { type: "ISBN_13"; identifier: string }[];
  categories: Genre[];
  description: string;
  imageLinks: { thumbnail: string };
  /** Colors and shape for the generated placeholder cover. */
  cover: {
    background: string;
    foreground: string;
    accent: string;
    motif: CoverMotif;
  };
  averageRating: number;
  ratingsCount: number;
  /** Shelvings and ratings in the last 7 days. */
  weeklyActivity: number;
  moods: Mood[];
  pace: Pace;
};
