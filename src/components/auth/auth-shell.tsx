import type { ReactNode } from "react";
import { useTranslations } from "next-intl";
import type { Book } from "@/types";
import { CoverWall } from "@/components/cover-wall";
import { ThemeToggle } from "@/components/theme-toggle";
import { Link } from "@/i18n/navigation";
import { container, focusRing } from "@/lib/styles";
import { cn } from "@/lib/utils";

/** Minimal frame for the auth and onboarding screens: brand, theme toggle and a dimmed cover wall. */
export function AuthShell({
  books,
  children,
}: {
  books: Book[];
  children: ReactNode;
}) {
  const t = useTranslations("Common");

  return (
    <div className="relative isolate flex flex-1 flex-col overflow-hidden">
      <CoverWall
        books={books}
        className="top-1/2 left-[-10%] w-[180%] -translate-y-1/2 opacity-40 md:left-[10%] md:w-[120%] md:opacity-60"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-b from-background/85 via-background/90 to-background"
      />
      <header
        className={cn(container, "flex h-16 items-center justify-between")}
      >
        <Link
          href="/"
          aria-label={t("home")}
          className={cn(
            "font-display text-[22px] font-extrabold tracking-[-0.04em]",
            focusRing,
          )}
        >
          {t("brand")}
        </Link>
        <ThemeToggle className="rounded-full hover:bg-muted" />
      </header>
      <main className="flex flex-1 items-start justify-center px-4 pt-6 pb-16 sm:px-6 md:items-center md:pt-0">
        {children}
      </main>
    </div>
  );
}

/** Raised card that holds a form. */
export function AuthCard({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "w-full max-w-md rounded-3xl border border-border bg-card p-6 shadow-xl shadow-black/5 sm:p-9",
        className,
      )}
    >
      {children}
    </div>
  );
}
