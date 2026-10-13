// Domain types for reviews. Ratings use half-star steps.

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
