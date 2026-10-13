import { useTranslations } from "next-intl";
import { focusRing } from "@/lib/styles";
import { cn } from "@/lib/utils";

export function SectionHeading({
  id,
  title,
  hint,
  seeAll = true,
}: {
  id: string;
  title: string;
  hint?: string;
  seeAll?: boolean;
}) {
  const t = useTranslations("Common");

  return (
    <div className="mb-6 flex items-end justify-between gap-4">
      <div>
        <h2
          id={id}
          className="font-display text-[28px] leading-tight font-bold tracking-[-0.025em] md:text-[34px]"
        >
          {title}
        </h2>
        {hint && <p className="mt-1 text-sm text-muted-foreground">{hint}</p>}
      </div>
      {seeAll && (
        <a
          href="#"
          className={cn(
            "shrink-0 text-sm font-semibold text-primary hover:underline",
            focusRing,
          )}
        >
          {t("seeAll")}
        </a>
      )}
    </div>
  );
}
