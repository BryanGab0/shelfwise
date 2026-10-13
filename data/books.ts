// Mock catalog for the visual prototype.
// Catalog fields mirror the Google Books `volumeInfo` shape; ratings, moods,
// pace and weekly activity are Shelfwise community data.

import { uniqueBookSlug } from "@/lib/slug";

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

type BookInput = Omit<
  Book,
  "slug" | "imageLinks" | "industryIdentifiers" | "language"
> & {
  isbn13: string;
};

function placeholderCover(title: string, background: string, fg: string) {
  const bg = background.replace("#", "");
  const text = encodeURIComponent(title);
  return `https://placehold.co/400x600/${bg}/${fg.replace("#", "")}.png?text=${text}`;
}

function book({ isbn13, ...input }: BookInput): Omit<Book, "slug"> {
  return {
    ...input,
    language: "en",
    industryIdentifiers: [{ type: "ISBN_13", identifier: isbn13 }],
    imageLinks: {
      thumbnail: placeholderCover(
        input.title,
        input.cover.background,
        input.cover.foreground,
      ),
    },
  };
}

// Slugs are assigned in catalog order, so a book that is already cached keeps
// its slug when a later book shares the title.
function withSlugs(list: Omit<Book, "slug">[]): Book[] {
  const taken = new Set<string>();
  return list.map((b) => {
    const slug = uniqueBookSlug(b, taken);
    taken.add(slug);
    return { ...b, slug };
  });
}

export const books: Book[] = withSlugs([
  book({
    id: "project-hail-mary",
    title: "Project Hail Mary",
    authors: ["Andy Weir"],
    publisher: "Ballantine Books",
    publishedDate: "2021-05-04",
    pageCount: 496,
    isbn13: "9780593135204",
    categories: ["science-fiction"],
    description:
      "A schoolteacher wakes up alone on a spaceship with no memory of how he got there, and slowly realizes he is humanity's last chance against a dimming sun.",
    cover: {
      background: "#0E2A47",
      foreground: "#F7E7B4",
      accent: "#F28C28",
      motif: "circle",
    },
    averageRating: 4.62,
    ratingsCount: 4812,
    weeklyActivity: 318,
    moods: ["adventurous", "funny", "hopeful"],
    pace: "fast",
  }),
  book({
    id: "fourth-wing",
    title: "Fourth Wing",
    authors: ["Rebecca Yarros"],
    publisher: "Entangled: Red Tower Books",
    publishedDate: "2023-05-02",
    pageCount: 528,
    isbn13: "9781649374042",
    categories: ["fantasy", "romance"],
    description:
      "Violet Sorrengail was meant to be a scribe. Instead she is forced into a war college for dragon riders, where the dragons choose who lives.",
    cover: {
      background: "#1A1A1A",
      foreground: "#E8C468",
      accent: "#8C1C13",
      motif: "frame",
    },
    averageRating: 4.08,
    ratingsCount: 6230,
    weeklyActivity: 402,
    moods: ["adventurous", "tense", "emotional"],
    pace: "fast",
  }),
  book({
    id: "tomorrow-and-tomorrow-and-tomorrow",
    title: "Tomorrow, and Tomorrow, and Tomorrow",
    authors: ["Gabrielle Zevin"],
    publisher: "Knopf",
    publishedDate: "2022-07-05",
    pageCount: 416,
    isbn13: "9780593321201",
    categories: ["literary-fiction", "contemporary"],
    description:
      "Two childhood friends become creative partners in video game design, and their thirty-year collaboration is tested by fame, love and loss.",
    cover: {
      background: "#F2E3C9",
      foreground: "#1F3A5F",
      accent: "#E4572E",
      motif: "stripes",
    },
    averageRating: 4.21,
    ratingsCount: 3104,
    weeklyActivity: 141,
    moods: ["emotional", "reflective"],
    pace: "medium",
  }),
  book({
    id: "the-midnight-library",
    title: "The Midnight Library",
    authors: ["Matt Haig"],
    publisher: "Viking",
    publishedDate: "2020-09-29",
    pageCount: 304,
    isbn13: "9780525559474",
    categories: ["contemporary", "fantasy"],
    description:
      "Between life and death there is a library, and every book in it is a version of the life Nora could have lived.",
    cover: {
      background: "#16263F",
      foreground: "#F4EBD0",
      accent: "#7FB7BE",
      motif: "band",
    },
    averageRating: 3.94,
    ratingsCount: 5520,
    weeklyActivity: 96,
    moods: ["hopeful", "reflective", "emotional"],
    pace: "medium",
  }),
  book({
    id: "dune",
    title: "Dune",
    authors: ["Frank Herbert"],
    publisher: "Ace",
    publishedDate: "1965-08-01",
    pageCount: 688,
    isbn13: "9780441172719",
    categories: ["science-fiction"],
    description:
      "On the desert planet Arrakis, young Paul Atreides is caught in a struggle over the most valuable substance in the universe.",
    cover: {
      background: "#D9822B",
      foreground: "#2B1608",
      accent: "#F6D8AE",
      motif: "circle",
    },
    averageRating: 4.31,
    ratingsCount: 5980,
    weeklyActivity: 187,
    moods: ["adventurous", "reflective", "tense"],
    pace: "slow",
  }),
  book({
    id: "circe",
    title: "Circe",
    authors: ["Madeline Miller"],
    publisher: "Little, Brown and Company",
    publishedDate: "2018-04-10",
    pageCount: 393,
    isbn13: "9780316556347",
    categories: ["fantasy", "historical-fiction"],
    description:
      "Banished to an island by Zeus, the witch Circe learns to wield her power among gods, monsters and mortals.",
    cover: {
      background: "#C9A227",
      foreground: "#14213D",
      accent: "#7A2E1F",
      motif: "frame",
    },
    averageRating: 4.33,
    ratingsCount: 4410,
    weeklyActivity: 88,
    moods: ["emotional", "reflective", "adventurous"],
    pace: "medium",
  }),
  book({
    id: "atomic-habits",
    title: "Atomic Habits",
    subtitle: "An Easy & Proven Way to Build Good Habits & Break Bad Ones",
    authors: ["James Clear"],
    publisher: "Avery",
    publishedDate: "2018-10-16",
    pageCount: 320,
    isbn13: "9780735211292",
    categories: ["self-help"],
    description:
      "A practical framework for improving a little every day, built on how small habits compound over time.",
    cover: {
      background: "#F5F1E8",
      foreground: "#111111",
      accent: "#C8A75B",
      motif: "plain",
    },
    averageRating: 4.27,
    ratingsCount: 3870,
    weeklyActivity: 77,
    moods: ["hopeful"],
    pace: "fast",
  }),
  book({
    id: "the-seven-husbands-of-evelyn-hugo",
    title: "The Seven Husbands of Evelyn Hugo",
    authors: ["Taylor Jenkins Reid"],
    publisher: "Atria Books",
    publishedDate: "2017-06-13",
    pageCount: 389,
    isbn13: "9781501161933",
    categories: ["historical-fiction", "romance"],
    description:
      "A reclusive Hollywood icon finally tells the truth about her glamorous, scandalous life, and about the one great love she hid.",
    cover: {
      background: "#0F3D3E",
      foreground: "#F1E0C5",
      accent: "#E07A8B",
      motif: "band",
    },
    averageRating: 4.44,
    ratingsCount: 5210,
    weeklyActivity: 154,
    moods: ["emotional", "reflective"],
    pace: "medium",
  }),
  book({
    id: "piranesi",
    title: "Piranesi",
    authors: ["Susanna Clarke"],
    publisher: "Bloomsbury Publishing",
    publishedDate: "2020-09-15",
    pageCount: 272,
    isbn13: "9781635575637",
    categories: ["fantasy", "literary-fiction"],
    description:
      "Piranesi lives in the House, an endless maze of halls and statues washed by tides, and keeps a careful journal of everything he finds.",
    cover: {
      background: "#5C7C8A",
      foreground: "#F2F2EB",
      accent: "#D4C9A8",
      motif: "frame",
    },
    averageRating: 4.71,
    ratingsCount: 38,
    weeklyActivity: 22,
    moods: ["mysterious", "reflective", "hopeful"],
    pace: "slow",
  }),
  book({
    id: "klara-and-the-sun",
    title: "Klara and the Sun",
    authors: ["Kazuo Ishiguro"],
    publisher: "Knopf",
    publishedDate: "2021-03-02",
    pageCount: 303,
    isbn13: "9780593318171",
    categories: ["literary-fiction", "science-fiction"],
    description:
      "Klara, an Artificial Friend, watches the world from a store window and waits to be chosen, then tries to understand the family that takes her home.",
    cover: {
      background: "#F3C969",
      foreground: "#2E2A24",
      accent: "#E05D3A",
      motif: "circle",
    },
    averageRating: 3.81,
    ratingsCount: 1940,
    weeklyActivity: 31,
    moods: ["reflective", "emotional"],
    pace: "slow",
  }),
  book({
    id: "the-silent-patient",
    title: "The Silent Patient",
    authors: ["Alex Michaelides"],
    publisher: "Celadon Books",
    publishedDate: "2019-02-05",
    pageCount: 336,
    isbn13: "9781250301697",
    categories: ["thriller", "mystery"],
    description:
      "A famous painter shoots her husband and never speaks again. A psychotherapist becomes obsessed with finding out why.",
    cover: {
      background: "#D9DCE0",
      foreground: "#1B1E23",
      accent: "#9B1D20",
      motif: "stripes",
    },
    averageRating: 4.09,
    ratingsCount: 4630,
    weeklyActivity: 112,
    moods: ["dark", "mysterious", "tense"],
    pace: "fast",
  }),
  book({
    id: "educated",
    title: "Educated",
    subtitle: "A Memoir",
    authors: ["Tara Westover"],
    publisher: "Random House",
    publishedDate: "2018-02-20",
    pageCount: 334,
    isbn13: "9780399590504",
    categories: ["memoir"],
    description:
      "Raised by survivalists in the mountains of Idaho, Tara Westover first set foot in a classroom at seventeen and went on to earn a PhD from Cambridge.",
    cover: {
      background: "#EDE6D6",
      foreground: "#2D2A26",
      accent: "#3F6E8C",
      motif: "plain",
    },
    averageRating: 4.46,
    ratingsCount: 3720,
    weeklyActivity: 64,
    moods: ["emotional", "hopeful", "reflective"],
    pace: "medium",
  }),
  book({
    id: "beach-read",
    title: "Beach Read",
    authors: ["Emily Henry"],
    publisher: "Berkley",
    publishedDate: "2020-05-19",
    pageCount: 361,
    isbn13: "9781984806734",
    categories: ["romance", "contemporary"],
    description:
      "A romance writer and a literary novelist with writer's block swap genres for one summer, and neither expects to fall for the other.",
    cover: {
      background: "#F7B8A2",
      foreground: "#1D3557",
      accent: "#FFE66D",
      motif: "band",
    },
    averageRating: 3.97,
    ratingsCount: 2860,
    weeklyActivity: 133,
    moods: ["funny", "emotional", "hopeful"],
    pace: "fast",
  }),
  book({
    id: "mexican-gothic",
    title: "Mexican Gothic",
    authors: ["Silvia Moreno-Garcia"],
    publisher: "Del Rey",
    publishedDate: "2020-06-30",
    pageCount: 301,
    isbn13: "9780525620785",
    categories: ["horror", "historical-fiction"],
    description:
      "In 1950s Mexico, Noemí travels to a decaying mansion to rescue her cousin and finds a family with terrible secrets.",
    cover: {
      background: "#3B0D2E",
      foreground: "#F2C6D0",
      accent: "#C7A44C",
      motif: "frame",
    },
    averageRating: 3.72,
    ratingsCount: 1620,
    weeklyActivity: 58,
    moods: ["dark", "mysterious", "tense"],
    pace: "medium",
  }),
  book({
    id: "the-hobbit",
    title: "The Hobbit",
    authors: ["J.R.R. Tolkien"],
    publisher: "Mariner Books",
    publishedDate: "1937-09-21",
    pageCount: 310,
    isbn13: "9780547928227",
    categories: ["fantasy"],
    description:
      "Bilbo Baggins is swept out of his comfortable hobbit-hole and into a quest with thirteen dwarves and a wizard to reclaim a dragon's treasure.",
    cover: {
      background: "#2F4A2C",
      foreground: "#F0E2B6",
      accent: "#B5651D",
      motif: "circle",
    },
    averageRating: 4.29,
    ratingsCount: 5340,
    weeklyActivity: 49,
    moods: ["adventurous", "funny", "hopeful"],
    pace: "medium",
  }),
  book({
    id: "sapiens",
    title: "Sapiens",
    subtitle: "A Brief History of Humankind",
    authors: ["Yuval Noah Harari"],
    publisher: "Harper",
    publishedDate: "2015-02-10",
    pageCount: 443,
    isbn13: "9780062316097",
    categories: ["history"],
    description:
      "How Homo sapiens came to dominate the planet, from the cognitive revolution to the age of science and empire.",
    cover: {
      background: "#FFFFFF",
      foreground: "#1A1A1A",
      accent: "#C0392B",
      motif: "plain",
    },
    averageRating: 4.36,
    ratingsCount: 3290,
    weeklyActivity: 41,
    moods: ["reflective"],
    pace: "medium",
  }),
  book({
    id: "gone-girl",
    title: "Gone Girl",
    authors: ["Gillian Flynn"],
    publisher: "Crown",
    publishedDate: "2012-06-05",
    pageCount: 422,
    isbn13: "9780307588371",
    categories: ["thriller", "mystery"],
    description:
      "On their fifth anniversary, Amy Dunne disappears, and every clue points at her husband, who may not be telling the whole truth.",
    cover: {
      background: "#111827",
      foreground: "#F9FAFB",
      accent: "#E11D48",
      motif: "stripes",
    },
    averageRating: 4.12,
    ratingsCount: 5070,
    weeklyActivity: 72,
    moods: ["dark", "tense", "mysterious"],
    pace: "fast",
  }),
  book({
    id: "a-little-life",
    title: "A Little Life",
    authors: ["Hanya Yanagihara"],
    publisher: "Doubleday",
    publishedDate: "2015-03-10",
    pageCount: 720,
    isbn13: "9780804172707",
    categories: ["literary-fiction"],
    description:
      "Four college friends move to New York, and over decades their lives orbit around Jude, a brilliant man shaped by a past he cannot escape.",
    cover: {
      background: "#B9B4AA",
      foreground: "#26221E",
      accent: "#6B4E3D",
      motif: "band",
    },
    averageRating: 4.32,
    ratingsCount: 2470,
    weeklyActivity: 103,
    moods: ["dark", "emotional", "reflective"],
    pace: "slow",
  }),
  book({
    id: "yellowface",
    title: "Yellowface",
    authors: ["R.F. Kuang"],
    publisher: "William Morrow",
    publishedDate: "2023-05-16",
    pageCount: 336,
    isbn13: "9780063250833",
    categories: ["literary-fiction", "thriller"],
    description:
      "When her rival dies, struggling writer June Hayward steals her unfinished manuscript and publishes it as her own.",
    cover: {
      background: "#F2C230",
      foreground: "#141414",
      accent: "#141414",
      motif: "stripes",
    },
    averageRating: 3.84,
    ratingsCount: 2150,
    weeklyActivity: 167,
    moods: ["dark", "funny", "tense"],
    pace: "fast",
  }),
  book({
    id: "the-thursday-murder-club",
    title: "The Thursday Murder Club",
    authors: ["Richard Osman"],
    publisher: "Pamela Dorman Books",
    publishedDate: "2020-09-22",
    pageCount: 382,
    isbn13: "9781984880963",
    categories: ["mystery"],
    description:
      "Four friends in a retirement village meet weekly to study cold cases, until a real murder lands on their doorstep.",
    cover: {
      background: "#2B6F77",
      foreground: "#FFF8E7",
      accent: "#F2A541",
      motif: "circle",
    },
    averageRating: 4.03,
    ratingsCount: 1880,
    weeklyActivity: 39,
    moods: ["funny", "mysterious"],
    pace: "medium",
  }),
]);
