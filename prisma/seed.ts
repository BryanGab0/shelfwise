// Development seed: replaces every row with the prototype's mock data.
// Run with `npm run db:seed` (also run by `prisma migrate reset`).
// Refuses to run in production.

import { createPrismaClient } from "./client";
import { assertNotProductionEnv } from "./seed/guard";
import { seedMockData } from "./seed/mock-data";

async function main() {
  try {
    process.loadEnvFile();
  } catch {
    // No .env file: the variables come from the environment.
  }
  assertNotProductionEnv(process.env);

  const prisma = createPrismaClient();
  try {
    await seedMockData(prisma);
    console.log("Seeded the database with the mock data.");
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
