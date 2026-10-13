import { test as base, expect } from "@playwright/test";

/**
 * Fails a test when the page throws an uncaught error, logs a console error
 * or loads a missing resource, so a smoke test catches broken client code as
 * well as broken pages. The page's own status is checked by each test, since
 * some of them expect a 404.
 */
export const test = base.extend<{ pageErrors: string[] }>({
  pageErrors: [
    async ({ page }, use) => {
      const errors: string[] = [];
      page.on("pageerror", (error) => errors.push(error.message));
      page.on("console", (message) => {
        // Failed requests are reported below, with their URL.
        if (message.text().startsWith("Failed to load resource")) return;
        if (message.type() === "error") errors.push(message.text());
      });
      page.on("response", (response) => {
        if (
          response.status() >= 400 &&
          !response.request().isNavigationRequest()
        ) {
          errors.push(`${response.status()} ${response.url()}`);
        }
      });
      await use(errors);
      expect(errors, "errors in the browser").toEqual([]);
    },
    { auto: true },
  ],
});

export { expect };
