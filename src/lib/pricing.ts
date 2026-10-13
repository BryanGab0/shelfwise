// Shelfwise Plus pricing. These are placeholders until payments exist: change
// the amounts or the currency here and the pricing page follows.

export const plusPrice = {
  currency: "USD",
  monthly: 4,
  yearly: 36,
} as const;

export type Billing = "monthly" | "yearly";

/** Share saved by paying yearly instead of twelve months, from 0 to 1. */
export function yearlySavings() {
  return 1 - plusPrice.yearly / (plusPrice.monthly * 12);
}

// Free features stay free forever and must never move to Plus.
export const freeFeatures = [
  "rate",
  "shelves",
  "social",
  "discovery",
  "stats",
  "yearInBooks",
  "import",
  "noAds",
] as const;

export const plusFeatures = [
  "advancedStats",
  "customization",
  "badge",
  "notes",
  "filters",
  "earlyAccess",
] as const;
