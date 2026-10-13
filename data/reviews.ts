// Mock reviews for the visual prototype. Ratings use half-star steps.

export type Review = {
  id: string;
  bookId: string;
  userId: string;
  rating: number;
  body: string;
  hasSpoilers: boolean;
  likes: number;
  createdAt: string;
};

export const reviews: Review[] = [
  {
    id: "r1",
    bookId: "project-hail-mary",
    userId: "u1",
    rating: 5,
    body: "I laughed out loud on a train twice. The science is dense but never dull, and the friendship at the center of it is the warmest thing I read all year.",
    hasSpoilers: false,
    likes: 214,
    createdAt: "2026-09-28",
  },
  {
    id: "r2",
    bookId: "project-hail-mary",
    userId: "u4",
    rating: 4.5,
    body: "The flashbacks that explain why he is on the ship completely change how you see him. The final chapter, set years later, made me cry in a good way.",
    hasSpoilers: true,
    likes: 97,
    createdAt: "2026-09-14",
  },
  {
    id: "r3",
    bookId: "project-hail-mary",
    userId: "u2",
    rating: 4,
    body: "Pure fun. A little long in the middle, but the problem-solving loop never gets old.",
    hasSpoilers: false,
    likes: 31,
    createdAt: "2026-08-30",
  },
  {
    id: "r4",
    bookId: "fourth-wing",
    userId: "u5",
    rating: 4.5,
    body: "Dragons with attitude, a brutal school and a slow burn that actually burns. I read it in two sittings.",
    hasSpoilers: false,
    likes: 188,
    createdAt: "2026-10-02",
  },
  {
    id: "r5",
    bookId: "fourth-wing",
    userId: "u6",
    rating: 3,
    body: "The last-page reveal about Violet's mother and the war beyond the wards felt rushed after so much setup.",
    hasSpoilers: true,
    likes: 42,
    createdAt: "2026-09-21",
  },
  {
    id: "r6",
    bookId: "dune",
    userId: "u2",
    rating: 5,
    body: "Every reread shows me something new about power, ecology and religion. The appendices are worth your time too.",
    hasSpoilers: false,
    likes: 156,
    createdAt: "2026-09-10",
  },
  {
    id: "r7",
    bookId: "dune",
    userId: "u3",
    rating: 4,
    body: "The first hundred pages are a wall of names, but once the family lands on Arrakis it is impossible to put down.",
    hasSpoilers: false,
    likes: 64,
    createdAt: "2026-08-19",
  },
  {
    id: "r8",
    bookId: "circe",
    userId: "u6",
    rating: 5,
    body: "Myth told from the inside of a lonely, stubborn, growing woman. The prose glows.",
    hasSpoilers: false,
    likes: 132,
    createdAt: "2026-09-25",
  },
  {
    id: "r9",
    bookId: "circe",
    userId: "u1",
    rating: 4.5,
    body: "Her final choice about immortality is the perfect ending. She finally decides what her life is for.",
    hasSpoilers: true,
    likes: 58,
    createdAt: "2026-09-02",
  },
  {
    id: "r10",
    bookId: "the-midnight-library",
    userId: "u4",
    rating: 3.5,
    body: "A comforting idea, a bit on the nose. Still, I closed it feeling lighter.",
    hasSpoilers: false,
    likes: 47,
    createdAt: "2026-09-30",
  },
  {
    id: "r11",
    bookId: "the-midnight-library",
    userId: "u5",
    rating: 4,
    body: "Once Nora realizes the library only exists while she is between life and death, every choice gets heavier.",
    hasSpoilers: true,
    likes: 22,
    createdAt: "2026-09-08",
  },
  {
    id: "r12",
    bookId: "the-silent-patient",
    userId: "u3",
    rating: 4,
    body: "Fast, twisty and very hard to stop reading after midnight.",
    hasSpoilers: false,
    likes: 76,
    createdAt: "2026-10-05",
  },
  {
    id: "r13",
    bookId: "the-silent-patient",
    userId: "u2",
    rating: 3.5,
    body: "The twist works because the two timelines are not what they seem. The therapist's story was happening years before Alicia's.",
    hasSpoilers: true,
    likes: 39,
    createdAt: "2026-09-17",
  },
  {
    id: "r14",
    bookId: "the-seven-husbands-of-evelyn-hugo",
    userId: "u1",
    rating: 5,
    body: "Glamour on the surface, a real love story underneath. Evelyn is unforgettable.",
    hasSpoilers: false,
    likes: 201,
    createdAt: "2026-10-01",
  },
  {
    id: "r15",
    bookId: "piranesi",
    userId: "u6",
    rating: 5,
    body: "Strange, gentle and full of wonder. Go in knowing as little as possible.",
    hasSpoilers: false,
    likes: 18,
    createdAt: "2026-09-12",
  },
  {
    id: "r16",
    bookId: "the-hobbit",
    userId: "u5",
    rating: 4.5,
    body: "Cozy and quietly brave. Reading it aloud is the best way to enjoy it.",
    hasSpoilers: false,
    likes: 88,
    createdAt: "2026-08-27",
  },
  {
    id: "r17",
    bookId: "gone-girl",
    userId: "u4",
    rating: 4,
    body: "Two unreliable narrators trying to out-write each other. Sharp and nasty in the best way.",
    hasSpoilers: false,
    likes: 93,
    createdAt: "2026-09-19",
  },
  {
    id: "r18",
    bookId: "educated",
    userId: "u3",
    rating: 5,
    body: "Hard to read at times, impossible to forget. A memoir about what education costs and what it gives back.",
    hasSpoilers: false,
    likes: 124,
    createdAt: "2026-09-06",
  },
  {
    id: "r19",
    bookId: "the-thursday-murder-club",
    userId: "u6",
    rating: 4,
    body: "The answer was hiding in the very first meeting of the club, in a line I read as a joke. Elizabeth knew all along and the book lets you catch up with her.",
    hasSpoilers: true,
    likes: 12,
    createdAt: "2026-10-11",
  },
];

export function getReviewsForBook(bookId: string) {
  return reviews
    .filter((r) => r.bookId === bookId)
    .sort((a, b) => b.likes - a.likes);
}

export function getReviewsByUser(userId: string) {
  return reviews
    .filter((r) => r.userId === userId)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}
