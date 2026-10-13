import { ChevronDown } from "lucide-react";
import { useTranslations } from "next-intl";
import { licenseUrl } from "@/lib/nav";
import { focusRing } from "@/lib/styles";
import { cn } from "@/lib/utils";

const questions = ["ads", "data", "openSource", "free"] as const;

/** Short FAQ built on native disclosure widgets, so it works with the keyboard as is. */
export function PricingFaq() {
  const t = useTranslations("Pricing.faq");

  return (
    <div className="divide-y divide-border border-y border-border">
      {questions.map((id) => (
        <details key={id} className="group">
          <summary
            className={cn(
              "flex cursor-pointer list-none items-center justify-between gap-4 rounded-sm py-5 font-semibold md:text-lg [&::-webkit-details-marker]:hidden",
              focusRing,
            )}
          >
            {t(`${id}Q`)}
            <ChevronDown
              aria-hidden
              className="size-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-180 motion-reduce:transition-none"
            />
          </summary>
          <p className="max-w-[65ch] pb-6 leading-relaxed text-muted-foreground">
            {t.rich(`${id}A`, {
              license: (chunks) => (
                <a
                  href={licenseUrl}
                  className={cn(
                    "font-semibold text-primary underline-offset-4 hover:underline",
                    focusRing,
                  )}
                >
                  {chunks}
                </a>
              ),
            })}
          </p>
        </details>
      ))}
    </div>
  );
}
