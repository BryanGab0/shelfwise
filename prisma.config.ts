import { defineConfig } from "prisma/config";

// Prisma does not read .env on its own. Local runs load it here; CI and
// Vercel set the variables in the environment instead.
try {
  process.loadEnvFile();
} catch {
  // No .env file.
}

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "tsx prisma/seed.ts",
  },
  datasource: {
    // Migrations need a direct connection; the app uses the pooled one.
    // `prisma generate` runs without a database, so the URL may be empty.
    url: process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL || "",
  },
});
