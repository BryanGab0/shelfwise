"use client";

import { EyeOff } from "lucide-react";
import { useTranslations } from "next-intl";
import { useId, useState } from "react";
import { focusRing } from "@/lib/styles";
import { cn } from "@/lib/utils";

/** Review body that stays collapsed until the reader asks to see it. */
export function SpoilerText({ children }: { children: React.ReactNode }) {
  const t = useTranslations("Book");
  const [open, setOpen] = useState(false);
  const bodyId = useId();

  return (
    <div className="mt-3">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 rounded-lg border border-dashed border-border bg-muted/50 px-3 py-2 text-sm">
        <span className="inline-flex items-center gap-1.5 font-medium text-muted-foreground">
          <EyeOff aria-hidden className="size-4" />
          {t("spoilerWarning")}
        </span>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={bodyId}
          onClick={() => setOpen((o) => !o)}
          className={cn(
            "font-semibold text-primary hover:underline",
            focusRing,
          )}
        >
          {open ? t("hideSpoiler") : t("showSpoiler")}
        </button>
      </div>
      <div id={bodyId} hidden={!open} className="mt-3">
        {children}
      </div>
    </div>
  );
}
