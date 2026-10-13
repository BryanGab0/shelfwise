import { defineConfig } from "vitest/config";

// Integration tests run against a real PostgreSQL database (DATABASE_URL),
// which they reset with the mock data. Never point them at production.
export default defineConfig({
  resolve: {
    tsconfigPaths: true,
  },
  test: {
    include: ["tests/integration/**/*.test.ts"],
    environment: "node",
    // Test files share one database, so they run one at a time.
    fileParallelism: false,
    testTimeout: 30_000,
    hookTimeout: 60_000,
  },
});
