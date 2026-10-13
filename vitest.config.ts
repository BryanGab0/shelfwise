import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    // Reads the `@/*` and `@data/*` aliases from tsconfig.json.
    tsconfigPaths: true,
  },
  test: {
    include: ["src/**/*.test.ts", "prisma/**/*.test.ts"],
    environment: "node",
  },
});
