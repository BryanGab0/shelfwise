import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";

const REPOSITORY_URL = "https://github.com/BryanGab0/shelfwise";

export function PrototypeFooter({ className }: { className?: string }) {
  const t = useTranslations("Prototype.common");

  return (
    <footer
      className={cn(
        "mt-20 flex flex-col gap-2 border-t border-border py-10 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between",
        className,
      )}
    >
      <p>
        <span className="font-semibold text-foreground">{t("brand")}</span>{" "}
        {t("noAds")} {t("prototypeNote")}
      </p>
      <p>
        {t("openSource")}{" "}
        <a
          href={REPOSITORY_URL}
          className="font-medium text-foreground underline underline-offset-4 hover:no-underline"
        >
          {t("sourceCode")}
        </a>
      </p>
    </footer>
  );
}
