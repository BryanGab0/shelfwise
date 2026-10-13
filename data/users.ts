// Mock reader profiles for the visual prototype.

export type User = {
  id: string;
  username: string;
  displayName: string;
  /** Background color for the generated initials avatar. */
  avatarColor: string;
  /** Shelfwise Plus supporter, shown with a badge. */
  isPlus: boolean;
  bio: string;
  followers: number;
  following: number;
  /** Yearly reading goal: number of books to finish in `year`. */
  readingGoal: { year: number; target: number };
};

export const users: User[] = [
  {
    id: "u1",
    username: "marisol.reads",
    displayName: "Marisol Vega",
    avatarColor: "#B5446E",
    isPlus: true,
    bio: "Sci-fi on weekdays, big historical romances on weekends. I review everything I finish, even the ones I loved less.",
    followers: 1284,
    following: 213,
    readingGoal: { year: 2026, target: 12 },
  },
  {
    id: "u2",
    username: "theo_pages",
    displayName: "Theo Lindqvist",
    avatarColor: "#2F6690",
    isPlus: false,
    bio: "Slow reader, long books. Currently trying to read every classic of the genre before I turn forty.",
    followers: 342,
    following: 158,
    readingGoal: { year: 2026, target: 10 },
  },
  {
    id: "u3",
    username: "nightstand",
    displayName: "Priya Raman",
    avatarColor: "#3A7D44",
    isPlus: true,
    bio: "Thrillers before bed, memoirs on Sunday mornings. Nurse by day.",
    followers: 871,
    following: 96,
    readingGoal: { year: 2026, target: 15 },
  },
  {
    id: "u4",
    username: "dogeared",
    displayName: "Sam Okafor",
    avatarColor: "#8E5572",
    isPlus: false,
    bio: "Folding page corners since 1998. Mostly mysteries and anything with a twist.",
    followers: 219,
    following: 301,
    readingGoal: { year: 2026, target: 12 },
  },
  {
    id: "u5",
    username: "inkandtea",
    displayName: "June Park",
    avatarColor: "#C06014",
    isPlus: false,
    bio: "Fantasy, cozy reads and a cup of tea. Reading aloud to my kids counts, right?",
    followers: 564,
    following: 187,
    readingGoal: { year: 2026, target: 20 },
  },
  {
    id: "u6",
    username: "marginalia",
    displayName: "Elena Rossi",
    avatarColor: "#4B3F72",
    isPlus: true,
    bio: "Literature teacher. I write in the margins and I am not sorry.",
    followers: 1907,
    following: 142,
    readingGoal: { year: 2026, target: 12 },
  },
  {
    id: "u7",
    username: "alex.rivera",
    displayName: "Alex Rivera",
    avatarColor: "#0F766E",
    isPlus: false,
    bio: "Just getting started on Shelfwise. Mostly science fiction and whatever my friends are reading.",
    followers: 12,
    following: 4,
    readingGoal: { year: 2026, target: 12 },
  },
];

/**
 * The prototype has no real accounts: signing in always signs in as this
 * reader. A returning sign-in follows `viewerDefaultFollowing`; a new account
 * from onboarding starts following no one.
 */
export const viewerId = "u7";

/** Address the simulated reader signs in with (magic link). */
export const viewerEmail = "alex.rivera@example.com";

export const viewerDefaultFollowing = ["u1", "u3", "u5", "u6"];

export function getUser(id: string) {
  return users.find((u) => u.id === id);
}

export function getUserByUsername(username: string) {
  return users.find((u) => u.username === username);
}
