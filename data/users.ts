// Mock reader profiles for the visual prototype.

export type User = {
  id: string;
  username: string;
  displayName: string;
  /** Background color for the generated initials avatar. */
  avatarColor: string;
  /** Shelfwise Plus supporter, shown with a badge. */
  isPlus: boolean;
};

export const users: User[] = [
  {
    id: "u1",
    username: "marisol.reads",
    displayName: "Marisol Vega",
    avatarColor: "#B5446E",
    isPlus: true,
  },
  {
    id: "u2",
    username: "theo_pages",
    displayName: "Theo Lindqvist",
    avatarColor: "#2F6690",
    isPlus: false,
  },
  {
    id: "u3",
    username: "nightstand",
    displayName: "Priya Raman",
    avatarColor: "#3A7D44",
    isPlus: true,
  },
  {
    id: "u4",
    username: "dogeared",
    displayName: "Sam Okafor",
    avatarColor: "#8E5572",
    isPlus: false,
  },
  {
    id: "u5",
    username: "inkandtea",
    displayName: "June Park",
    avatarColor: "#C06014",
    isPlus: false,
  },
  {
    id: "u6",
    username: "marginalia",
    displayName: "Elena Rossi",
    avatarColor: "#4B3F72",
    isPlus: true,
  },
];

export function getUser(id: string) {
  return users.find((u) => u.id === id);
}
