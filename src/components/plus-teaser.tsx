import { ArrowRight, Lock, Sparkles } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { focusRing } from "@/lib/styles";
import { cn } from "@/lib/utils";

type PlusTeaserProps = {
  id: string;
  title: string;
  body: string;
  soon: string;
  features: string[];
  className?: string;
};

/** A quiet note about Plus features. It never hides or blocks free content. */
export function PlusTeaser({
  id,
  title,
  body,
  soon,
  features,
  className,
}: PlusTeaserProps) {
  const t = useTranslations("Common");

  return (
    <aside
      aria-labelledby={id}
      className={cn(
        "flex flex-col gap-3 rounded-xl border border-dashed border-border px-4 py-4 md:flex-row md:items-center md:gap-6 md:px-5",
        className,
      )}
    >
      <div className="md:max-w-sm">
        <h3
          id={id}
          className="flex flex-wrap items-center gap-2 text-sm font-semibold"
        >
          <Sparkles aria-hidden className="size-4 text-highlight" />
          {title}
          <span className="rounded-full bg-muted px-2 py-0.5 text-[11px] font-semibold text-muted-foreground">
            {soon}
          </span>
        </h3>
        <p className="mt-1 text-xs text-muted-foreground">{body}</p>
        <Link
          href="/pricing"
          className={cn(
            "mt-2 inline-flex items-center gap-1 rounded-sm text-xs font-semibold text-primary hover:underline",
            focusRing,
          )}
        >
          {t("plusLearnMore")}
          <ArrowRight aria-hidden className="size-3.5" />
        </Link>
      </div>
      <ul className="flex flex-wrap gap-2 md:ml-auto md:justify-end">
        {features.map((feature) => (
          <li
            key={feature}
            className="inline-flex h-8 items-center gap-1.5 rounded-full bg-muted/60 px-3 text-xs text-muted-foreground"
          >
            <Lock aria-hidden className="size-3" />
            {feature}
          </li>
        ))}
      </ul>
    </aside>
  );
}
