"use client";

import { Heart } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { focusRing } from "@/lib/styles";
import { cn } from "@/lib/utils";

/** Review like toggle, simulated on the client for the prototype. */
export function LikeButton({ likes, name }: { likes: number; name: string }) {
  const t = useTranslations("Book");
  const [liked, setLiked] = useState(false);
  const count = likes + (liked ? 1 : 0);

  return (
    <button
      type="button"
      aria-pressed={liked}
      aria-label={t("like", { name })}
      onClick={() => setLiked((l) => !l)}
      className={cn(
        "inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-xs font-semibold text-muted-foreground hover:bg-muted hover:text-foreground",
        liked && "text-primary",
        focusRing,
      )}
    >
      <Heart aria-hidden className={cn("size-4", liked && "fill-current")} />
      <span aria-hidden className="tabular-nums">
        {count}
      </span>
      <span className="sr-only">{t("likes", { count })}</span>
    </button>
  );
}
