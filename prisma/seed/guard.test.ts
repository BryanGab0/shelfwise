import { describe, expect, it } from "vitest";

import { assertNotProductionEnv, assertOnlyMockReaders } from "./guard";

describe("assertNotProductionEnv", () => {
  it("refuses NODE_ENV=production", () => {
    expect(() => assertNotProductionEnv({ NODE_ENV: "production" })).toThrow(
      /production/,
    );
  });

  it("refuses a Vercel production deployment", () => {
    expect(() =>
      assertNotProductionEnv({
        NODE_ENV: "development",
        VERCEL_ENV: "production",
      }),
    ).toThrow(/production/);
  });

  it("allows development, previews and tests", () => {
    expect(() => assertNotProductionEnv({})).not.toThrow();
    expect(() => assertNotProductionEnv({ NODE_ENV: "test" })).not.toThrow();
    expect(() =>
      assertNotProductionEnv({
        NODE_ENV: "development",
        VERCEL_ENV: "preview",
      }),
    ).not.toThrow();
  });
});

describe("assertOnlyMockReaders", () => {
  it("allows an empty database or mock readers only", () => {
    expect(() => assertOnlyMockReaders([])).not.toThrow();
    expect(() =>
      assertOnlyMockReaders([
        "alex.rivera@example.com",
        "theo_pages@example.com",
      ]),
    ).not.toThrow();
  });

  it("refuses a database with real readers", () => {
    expect(() =>
      assertOnlyMockReaders(["alex.rivera@example.com", "someone@gmail.com"]),
    ).toThrow(/1 reader/);
  });
});
