"use client";

import { RefreshCw } from "lucide-react";
import { focusRing } from "@/lib/styles";
import { cn } from "@/lib/utils";

/** Reloads the current page, for when the connection comes back. */
export function RetryButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={() => window.location.reload()}
      className={cn(
        "inline-flex h-11 items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground hover:opacity-90",
        focusRing,
      )}
    >
      <RefreshCw aria-hidden className="size-4" />
      {label}
    </button>
  );
}
