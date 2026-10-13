import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { container, focusRing } from "@/lib/styles";
import { cn } from "@/lib/utils";

export function SignUpBand() {
  const t = useTranslations();

  return (
    <section className={cn(container, "pt-16 md:pt-24")}>
      <div className="rounded-3xl bg-primary px-6 py-12 text-primary-foreground md:px-14 md:py-16">
        <h2 className="max-w-[18ch] font-display text-[32px] leading-[1] font-extrabold tracking-[-0.03em] md:text-[48px]">
          {t("Home.ctaTitle")}
        </h2>
        <p className="mt-4 max-w-md opacity-85">{t("Home.ctaBody")}</p>
        <Link
          href="/sign-up"
          className={cn(
            "mt-8 inline-flex h-12 items-center rounded-full bg-background px-7 font-semibold text-foreground hover:opacity-90",
            focusRing,
          )}
        >
          {t("Common.signUp")}
        </Link>
      </div>
    </section>
  );
}
