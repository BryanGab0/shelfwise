import { Star } from "lucide-react";
import { useFormatter, useTranslations } from "next-intl";
import { cn } from "@/lib/utils";

type StarRatingProps = {
  value: number;
  className?: string;
  starClassName?: string;
  showValue?: boolean;
};

/** Read-only star display. Interactive rating input is a separate component. */
export function StarRating({
  value,
  className,
  starClassName,
  showValue = true,
}: StarRatingProps) {
  const t = useTranslations("Common");
  const format = useFormatter();
  const rating = format.number(value, {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  });

  return (
    <span
      role="img"
      aria-label={t("rating", { rating })}
      className={cn("inline-flex items-center gap-1.5", className)}
    >
      <span aria-hidden className="inline-flex">
        {[0, 1, 2, 3, 4].map((i) => {
          const fill = Math.min(Math.max(value - i, 0), 1) * 100;
          return (
            <span key={i} className={cn("relative size-3.5", starClassName)}>
              <Star className="absolute inset-0 size-full opacity-30" />
              <span
                className="absolute inset-0 overflow-hidden"
                style={{ width: `${fill}%` }}
              >
                <Star className="size-full fill-current" />
              </span>
            </span>
          );
        })}
      </span>
      {showValue && (
        // Small gold text needs the darker tone for 4.5:1 in the light theme.
        <span
          aria-hidden
          className="font-semibold text-highlight-text tabular-nums"
        >
          {rating}
        </span>
      )}
    </span>
  );
}
