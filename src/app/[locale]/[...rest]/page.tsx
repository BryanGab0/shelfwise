import { notFound } from "next/navigation";

// Sends any unknown path under a locale to the styled 404 in ../not-found.tsx.
export default function CatchAll() {
  notFound();
}
