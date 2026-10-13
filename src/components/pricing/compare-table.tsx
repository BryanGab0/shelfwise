import { Check, Minus } from "lucide-react";
import { useTranslations } from "next-intl";
import { freeFeatures, plusFeatures } from "@/lib/pricing";
import { cn } from "@/lib/utils";

/** Free vs Plus, row by row. Every free feature is also in Plus. */
export function CompareTable() {
  const t = useTranslations("Pricing");
  const rows = [
    ...freeFeatures.map((id) => ({
      id,
      label: t(`freeFeatures.${id}`),
      free: true,
    })),
    ...plusFeatures.map((id) => ({
      id,
      label: t(`plusFeatures.${id}.name`),
      free: false,
    })),
  ];

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card">
      <table className="w-full text-left text-sm">
        <caption className="sr-only">{t("compareCaption")}</caption>
        <thead>
          <tr className="border-b border-border">
            <th scope="col" className="px-4 py-3 font-semibold md:px-6">
              {t("feature")}
            </th>
            <th
              scope="col"
              className="w-16 px-2 py-3 text-center font-semibold md:w-28"
            >
              {t("freeName")}
            </th>
            <th
              scope="col"
              className="w-16 px-2 py-3 text-center font-semibold md:w-28"
            >
              {t("plusName")}
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id} className="border-b border-border last:border-b-0">
              <th scope="row" className="px-4 py-3 font-normal md:px-6">
                {row.label}
              </th>
              <td className="px-2 py-3 text-center">
                <Mark included={row.free} />
              </td>
              <td className="px-2 py-3 text-center">
                <Mark included plus />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Mark({ included, plus }: { included: boolean; plus?: boolean }) {
  const t = useTranslations("Pricing");
  const Icon = included ? Check : Minus;

  return (
    <>
      <Icon
        aria-hidden
        className={cn(
          "mx-auto size-4",
          !included
            ? "text-muted-foreground"
            : plus
              ? "text-highlight"
              : "text-primary",
        )}
      />
      <span className="sr-only">
        {t(included ? "included" : "notIncluded")}
      </span>
    </>
  );
}
