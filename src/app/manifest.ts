import type { MetadataRoute } from "next";

// Colors come from the Marquee tokens in globals.css (dark is the flagship look).
export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/en",
    name: "Shelfwise",
    short_name: "Shelfwise",
    description:
      "Log your reading, rate in half stars and see what everyone is opening next.",
    start_url: "/en",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#121534",
    theme_color: "#121534",
    categories: ["books", "lifestyle", "social"],
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      {
        src: "/icons/maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
