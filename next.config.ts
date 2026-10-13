import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin();

const nextConfig: NextConfig = {
  // "use cache" with cache tags for pages that read from the database
  // (docs/ARCHITECTURE.md §6).
  cacheComponents: true,
  // Partial Prefetching answers the first visit to an unknown book or reader
  // with the route's App Shell and a 200 status before the page calls
  // notFound(). Kept off so a missing page is always a real 404.
  partialPrefetching: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default withNextIntl(nextConfig);
