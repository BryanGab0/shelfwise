import { ChevronLeft } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { container, focusRing } from "@/lib/styles";
import { cn } from "@/lib/utils";

type PageHeaderProps = {
  title: string;
  hint?: string;
  /** Link back to the parent listing, shown above the title. */
  back?: { href: string; label: string };
};

export function PageHeader({ title, hint, back }: PageHeaderProps) {
  return (
    <header className={cn(container, "pt-10 pb-8 md:pt-16 md:pb-12")}>
      {back && (
        <Link
          href={back.href}
          className={cn(
            "mb-4 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline",
            focusRing,
          )}
        >
          <ChevronLeft aria-hidden className="size-4" />
          {back.label}
        </Link>
      )}
      <h1 className="font-display text-[40px] leading-[0.95] font-extrabold tracking-[-0.035em] text-balance md:text-[64px]">
        {title}
      </h1>
      {hint && (
        <p className="mt-4 max-w-xl text-lg text-muted-foreground">{hint}</p>
      )}
    </header>
  );
}
