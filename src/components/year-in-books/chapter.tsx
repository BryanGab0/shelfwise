import { useTranslations } from "next-intl";
import type { ReactNode } from "react";
import { container } from "@/lib/styles";
import { cn } from "@/lib/utils";

type ChapterProps = {
  id: string;
  number: number;
  title: string;
  hint?: string;
  children: ReactNode;
};

/** One section of the Year in Books story, with its chapter number. */
export function Chapter({ id, number, title, hint, children }: ChapterProps) {
  const t = useTranslations("YearInBooks");

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={cn(container, "scroll-mt-20 pt-16 md:pt-24")}
    >
      <div className="mb-6 md:mb-8">
        <p className="text-xs font-semibold tracking-[0.18em] text-highlight-text uppercase">
          {t("chapter", { number })}
        </p>
        <h2
          id={`${id}-heading`}
          className="mt-2 font-display text-[28px] leading-tight font-bold tracking-[-0.025em] text-balance md:text-[44px]"
        >
          {title}
        </h2>
        {hint && (
          <p className="mt-1 max-w-xl text-sm text-muted-foreground md:text-base">
            {hint}
          </p>
        )}
      </div>
      <div className="space-y-4">{children}</div>
    </section>
  );
}
