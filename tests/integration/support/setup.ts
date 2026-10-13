import { vi } from "vitest";

// Integration tests call the query layer outside Next.js: load .env and
// replace the Next.js cache API, which only works inside a request.
try {
  process.loadEnvFile();
} catch {
  // No .env file: the variables come from the environment.
}

vi.mock("next/cache", () => ({
  cacheTag: () => {},
  cacheLife: () => {},
  revalidateTag: () => {},
}));
