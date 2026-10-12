import { useTranslations } from "next-intl";
import { moods } from "@data/books";
import { getBooksByMood } from "@/lib/books";
import { container, focusRing } from "@/lib/styles";
import { cn } from "@/lib/utils";
import { SectionHeading } from "./section-heading";

export function MoodList() {
  const t = useTranslations();

  return (
    <section
      id="moods"
      aria-labelledby="moods-heading"
      className={cn(container, "scroll-mt-20 pt-16 md:pt-24")}
    >
      <SectionHeading id="moods-heading" title={t("Home.byMood")} />
      <ul className="flex flex-wrap gap-2">
        {moods.map((mood) => (
          <li key={mood}>
            <a
              href="#"
              className={cn(
                "inline-flex h-11 items-center gap-2 rounded-full border border-border px-5 font-medium hover:border-primary hover:bg-muted",
                focusRing,
              )}
            >
              {t(`Moods.${mood}`)}
              <span className="text-sm text-muted-foreground tabular-nums">
                {getBooksByMood(mood).length}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
