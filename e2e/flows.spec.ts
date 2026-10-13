import { expect, test } from "./fixtures";

test("opens a book from the home page", async ({ page }) => {
  await page.goto("/en");
  const link = page.locator('main a[href^="/en/book/"]').first();
  const href = await link.getAttribute("href");
  await link.click();
  await expect(page).toHaveURL(href!);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
});

test("finds a book by title", async ({ page }) => {
  await page.goto("/en/search");
  await page
    .getByRole("searchbox", { name: "Search books and readers" })
    .fill("hail mary");
  await expect(
    page.locator('main a[href="/en/book/project-hail-mary"]').first(),
  ).toBeVisible();
});

test("signs in with the simulated account and opens the feed", async ({
  page,
}) => {
  await page.goto("/en/sign-in");
  await page.getByRole("link", { name: "Continue with Google" }).click();
  await expect(page).toHaveURL(/\/en\/feed$/);
  await expect(
    page.getByRole("heading", { level: 1, name: "Your feed" }),
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Account menu" }),
  ).toBeVisible();
});

test("switches between light and dark themes", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/en");
  const html = page.locator("html");
  await expect(html).not.toHaveClass(/\bdark\b/);
  await page.getByRole("button", { name: "Switch to dark theme" }).click();
  await expect(html).toHaveClass(/\bdark\b/);
  await page.reload();
  await expect(html).toHaveClass(/\bdark\b/);
  await page.getByRole("button", { name: "Switch to light theme" }).click();
  await expect(html).not.toHaveClass(/\bdark\b/);
});
