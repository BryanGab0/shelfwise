import { createSerwistRoute } from "@serwist/turbopack";
import { randomUUID } from "node:crypto";

// The offline page is precached with a per-build revision so it refreshes on deploy.
const revision = randomUUID();

export const { dynamic, dynamicParams, revalidate, generateStaticParams, GET } =
  createSerwistRoute({
    additionalPrecacheEntries: [{ url: "/en/offline", revision }],
    swSrc: "src/app/sw.ts",
  });
