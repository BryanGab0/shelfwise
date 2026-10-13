"use client";

import { BookmarkPlus, BookOpen, Check } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { focusRing } from "@/lib/styles";
import { cn } from "@/lib/utils";

const shelves = [
  { id: "wantToRead", icon: BookmarkPlus },
  { id: "reading", icon: BookOpen },
  { id: "read", icon: Check },
] as const;

type Shelf = (typeof shelves)[number]["id"];

/**
 * Picks one of the three system shelves. A book sits on at most one shelf, so
 * picking another moves it and picking the current one removes it. Simulated
 * on the client for the prototype.
 */
export function ShelfButton({ className }: { className?: string }) {
  const t = useTranslations("Book.shelf");
  const [shelf, setShelf] = useState<Shelf | null>(null);
  const [status, setStatus] = useState("");

  function toggle(next: Shelf) {
    if (shelf === next) {
      setShelf(null);
      setStatus(t("removed", { shelf: t(next) }));
    } else {
      setShelf(next);
      setStatus(t("saved", { shelf: t(next) }));
    }
  }

  return (
    <div className={className}>
      <div
        role="group"
        aria-label={t("label")}
        className="grid grid-cols-3 gap-1 rounded-full border border-border bg-card p-1"
      >
        {shelves.map(({ id, icon: Icon }) => {
          const active = shelf === id;
          return (
            <button
              key={id}
              type="button"
              aria-pressed={active}
              onClick={() => toggle(id)}
              className={cn(
                "inline-flex h-11 items-center justify-center gap-1.5 rounded-full px-3 text-sm font-semibold whitespace-nowrap transition-colors",
                active
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground",
                focusRing,
              )}
            >
              <Icon aria-hidden className="size-4 shrink-0" />
              {t(id)}
            </button>
          );
        })}
      </div>
      <p
        className="mt-2 min-h-5 text-xs text-muted-foreground"
        aria-live="polite"
      >
        {status || t("hint")}
      </p>
    </div>
  );
}
