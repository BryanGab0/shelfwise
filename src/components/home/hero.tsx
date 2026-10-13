import type { Book } from "@/types";
import { useTranslations } from "next-intl";
import { CoverWall } from "@/components/cover-wall";
import { Link } from "@/i18n/navigation";
import { container, focusRing } from "@/lib/styles";
import { cn } from "@/lib/utils";

export function Hero({ books }: { books: Book[] }) {
  const t = useTranslations("Home");

  return (
    <section className="relative isolate overflow-hidden">
      <CoverWall
        books={books}
        className="top-1/2 left-[-10%] w-[180%] -translate-y-1/2 opacity-70 md:left-[25%] md:w-[110%] md:opacity-100"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-b from-background/80 via-background/85 to-background md:bg-gradient-to-r md:from-background md:via-background/90 md:to-background/10"
      />
      <div className={cn(container, "pt-20 pb-24 md:pt-32 md:pb-36")}>
        <h1 className="max-w-[11ch] font-display text-[44px] leading-[0.95] font-extrabold tracking-[-0.035em] text-balance md:text-[76px]">
          {t("heroTitle")}
        </h1>
        <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">
          {t("heroBody")}
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Link
            href="/sign-up"
            className={cn(
              "inline-flex h-12 items-center rounded-full bg-primary px-7 font-semibold text-primary-foreground hover:opacity-90",
              focusRing,
            )}
          >
            {t("heroCta")}
          </Link>
          <Link
            href="/trending"
            className={cn(
              "inline-flex h-12 items-center rounded-full border border-border bg-background/60 px-7 font-semibold backdrop-blur hover:bg-muted",
              focusRing,
            )}
          >
            {t("heroSecondary")}
          </Link>
        </div>
      </div>
    </section>
  );
}
