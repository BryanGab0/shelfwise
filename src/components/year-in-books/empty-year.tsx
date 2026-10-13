import { BookDashed } from "lucide-react";
import { useTranslations } from "next-intl";
import type { User } from "@data/users";
import { container } from "@/lib/styles";
import { cn } from "@/lib/utils";
import { firstName, type YearInBooks } from "@/lib/year-in-books";

/** Shown when the reader finished no books in the year. */
export function EmptyYear({ user, recap }: { user: User; recap: YearInBooks }) {
  const t = useTranslations("YearInBooks");

  return (
    <div className={cn(container, "pt-4")}>
      <div className="flex flex-col items-center rounded-xl border border-dashed border-border px-6 py-12 text-center">
        <BookDashed aria-hidden className="size-8 text-muted-foreground" />
        <p className="mt-4 font-display text-xl font-bold tracking-[-0.02em]">
          {t("empty", {
            period: recap.isCurrentYear ? "current" : "past",
            name: firstName(user),
            year: recap.year,
          })}
        </p>
        <p className="mt-1 text-sm text-muted-foreground">{t("emptyBody")}</p>
      </div>
    </div>
  );
}
