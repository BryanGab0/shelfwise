import { expect, test } from "./fixtures";

// Every page of the prototype, read from the mock data.
const pages = [
  "/en",
  "/en/trending",
  "/en/top-rated",
  "/en/genres",
  "/en/genre/fantasy",
  "/en/moods",
  "/en/mood/adventurous",
  "/en/book/project-hail-mary",
  "/en/u/marisol.reads",
  "/en/u/marisol.reads/year/2026",
  "/en/search?q=dune",
  "/en/feed",
  "/en/pricing",
  "/en/sign-in",
  "/en/sign-up",
  "/en/onboarding",
  "/en/settings",
  "/en/privacy",
  "/en/terms",
  "/en/offline",
];

for (const path of pages) {
  test(`renders ${path}`, async ({ page }) => {
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });
}

test("redirects the root to the English site", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveURL(/\/en$/);
});

test("shows the not found page for an unknown route", async ({ page }) => {
  const response = await page.goto("/en/no-such-page");
  expect(response?.status()).toBe(404);
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "This page is not on the shelf",
    }),
  ).toBeVisible();
});

test("shows the not found page for an unknown book", async ({ page }) => {
  const response = await page.goto("/en/book/no-such-book");
  expect(response?.status()).toBe(404);
});
