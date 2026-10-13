// Domain types for readers.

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
