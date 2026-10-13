import { useFormatter, useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import type { YearInBooks } from "@/lib/year-in-books";
import { bigNumber, panel } from "./styles";

/** The two headline numbers: books and pages. */
export function Totals({ recap }: { recap: YearInBooks }) {
  const t = useTranslations("YearInBooks");
  const format = useFormatter();
  const perBook = Math.round(recap.pagesRead / recap.booksRead);

  return (
    <dl className="grid gap-4 sm:grid-cols-2">
      <div className={cn(panel, "flex flex-col-reverse gap-2")}>
        <dt className="text-lg font-semibold text-muted-foreground">
          {t("books", { count: recap.booksRead })}
        </dt>
        <dd
          className={cn(
            bigNumber,
            "text-[88px] text-highlight md:text-[120px]",
          )}
        >
          {format.number(recap.booksRead)}
        </dd>
      </div>
      <div className={cn(panel, "flex flex-col-reverse gap-2")}>
        <dt className="text-lg font-semibold text-muted-foreground">
          {t("pages", { count: recap.pagesRead })}
          <span className="mt-1 block text-sm font-normal">
            {t("pagesPerBook", { pages: format.number(perBook) })}
          </span>
        </dt>
        <dd className={cn(bigNumber, "text-[88px] md:text-[120px]")}>
          {format.number(recap.pagesRead)}
        </dd>
      </div>
    </dl>
  );
}
