import { useTranslations } from "next-intl";
import { PageHeader } from "@/components/listing/page-header";
import { PageShell } from "@/components/listing/page-shell";
import { container } from "@/lib/styles";
import { cn } from "@/lib/utils";

/** Placeholder legal text shared by the terms and privacy pages. */
export function LegalPage({ kind }: { kind: "terms" | "privacy" }) {
  const t = useTranslations("Legal");

  return (
    <PageShell>
      <PageHeader title={t(`${kind}Title`)} hint={t(`${kind}Intro`)} />
      <div className={cn(container, "max-w-3xl space-y-8")}>
        <p className="rounded-xl border border-border bg-card p-4 text-sm text-muted-foreground">
          {t("placeholder")}
        </p>
        {([1, 2, 3] as const).map((n) => (
          <section key={n}>
            <h2 className="font-display text-2xl font-bold tracking-tight">
              {t(`${kind}S${n}Title`)}
            </h2>
            <p className="mt-2 leading-relaxed text-muted-foreground">
              {t(`${kind}S${n}Body`)}
            </p>
          </section>
        ))}
      </div>
    </PageShell>
  );
}
