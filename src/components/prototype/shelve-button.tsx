"use client";

import { Check, Plus } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { cn } from "@/lib/utils";

/** Simulated "Want to read" toggle. Nothing is persisted in the prototype. */
export function ShelveButton({
  bookTitle,
  className,
  activeClassName,
}: {
  bookTitle: string;
  className?: string;
  activeClassName?: string;
}) {
  const t = useTranslations("Prototype.common");
  const [shelved, setShelved] = useState(false);

  return (
    <button
      type="button"
      aria-pressed={shelved}
      aria-label={t("wantToReadBook", { title: bookTitle })}
      onClick={() => setShelved((s) => !s)}
      className={cn(className, shelved && activeClassName)}
    >
      {shelved ? (
        <Check aria-hidden className="size-4" />
      ) : (
        <Plus aria-hidden className="size-4" />
      )}
      <span aria-hidden>{shelved ? t("onShelf") : t("wantToRead")}</span>
    </button>
  );
}
