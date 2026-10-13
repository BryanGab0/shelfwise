import { Sparkles } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { focusRing } from "@/lib/styles";
import { cn } from "@/lib/utils";

type PlusBadgeProps = {
  className?: string;
  /** Links to the pricing page. Turn it off when the badge sits inside another link. */
  link?: boolean;
};

/** Shelfwise Plus supporter badge. */
export function PlusBadge({ className, link = true }: PlusBadgeProps) {
  const t = useTranslations("Common");
  const classes = cn(
    "inline-flex items-center gap-1 rounded-full bg-highlight/20 px-2 py-0.5 text-[11px] font-bold tracking-wide text-foreground uppercase",
    link && cn("hover:bg-highlight/35", focusRing),
    className,
  );
  const content = (
    <>
      <Sparkles aria-hidden className="size-3 text-highlight" />
      <span aria-hidden>{t("plusBadge")}</span>
      <span className="sr-only">{t("plusBadgeLabel")}</span>
    </>
  );

  if (!link) {
    return (
      <span title={t("plusBadgeLabel")} className={classes}>
        {content}
      </span>
    );
  }

  return (
    <Link href="/pricing" title={t("plusLearnMore")} className={classes}>
      {content}
    </Link>
  );
}
