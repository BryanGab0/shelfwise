import { Sparkles } from "lucide-react";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";

/** Shelfwise Plus supporter badge. */
export function PlusBadge({ className }: { className?: string }) {
  const t = useTranslations("Common");

  return (
    <span
      title={t("plusBadgeLabel")}
      className={cn(
        "inline-flex items-center gap-1 rounded-full bg-highlight/20 px-2 py-0.5 text-[11px] font-bold tracking-wide text-foreground uppercase",
        className,
      )}
    >
      <Sparkles aria-hidden className="size-3 text-highlight" />
      <span aria-hidden>{t("plusBadge")}</span>
      <span className="sr-only">{t("plusBadgeLabel")}</span>
    </span>
  );
}
