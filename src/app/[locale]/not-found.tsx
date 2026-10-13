import { useTranslations } from "next-intl";
import { PageShell } from "@/components/listing/page-shell";
import { StatusPage } from "@/components/status-page";
import { Link } from "@/i18n/navigation";
import { focusRing } from "@/lib/styles";
import { cn } from "@/lib/utils";

const linkClass =
  "inline-flex h-11 items-center rounded-full px-6 text-sm font-semibold";

export default function NotFound() {
  const t = useTranslations("NotFound");

  return (
    <PageShell>
      <StatusPage marker="404" title={t("title")} body={t("body")}>
        <Link
          href="/"
          className={cn(
            linkClass,
            "bg-primary text-primary-foreground hover:opacity-90",
            focusRing,
          )}
        >
          {t("home")}
        </Link>
        <Link
          href="/trending"
          className={cn(
            linkClass,
            "border border-border hover:bg-muted",
            focusRing,
          )}
        >
          {t("browse")}
        </Link>
      </StatusPage>
    </PageShell>
  );
}
