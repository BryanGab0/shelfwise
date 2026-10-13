"use client";

import { Check, Sparkles } from "lucide-react";
import { useFormatter, useTranslations } from "next-intl";
import { useState } from "react";
import { Link } from "@/i18n/navigation";
import {
  freeFeatures,
  plusFeatures,
  plusPrice,
  yearlySavings,
  type Billing,
} from "@/lib/pricing";
import { useSession } from "@/lib/session";
import { focusRing } from "@/lib/styles";
import { cn } from "@/lib/utils";
import { pillButton, WaitlistForm } from "./waitlist-form";

const card = "flex flex-col rounded-2xl border p-5 md:p-7";

/** Billing switch plus the Free and Plus plan cards. */
export function PlanCards() {
  const t = useTranslations("Pricing");
  const [billing, setBilling] = useState<Billing>("yearly");

  return (
    <div>
      <BillingToggle value={billing} onChange={setBilling} />
      <ul
        aria-label={t("plansLabel")}
        className="mt-6 grid gap-4 md:mt-8 md:grid-cols-2 md:gap-6"
      >
        <li className="flex">
          <FreeCard />
        </li>
        <li className="flex">
          <PlusCard billing={billing} />
        </li>
      </ul>
      <p className="mt-4 text-center text-xs text-muted-foreground">
        {t("placeholderNote")}
      </p>
    </div>
  );
}

function BillingToggle({
  value,
  onChange,
}: {
  value: Billing;
  onChange: (value: Billing) => void;
}) {
  const t = useTranslations("Pricing");
  const format = useFormatter();
  const savings = format.number(yearlySavings(), {
    style: "percent",
    maximumFractionDigits: 0,
  });

  return (
    <fieldset className="flex justify-center">
      <legend className="sr-only">{t("billingLabel")}</legend>
      <div className="inline-flex rounded-full border border-border bg-card p-1">
        {(["monthly", "yearly"] as const).map((option) => (
          <label
            key={option}
            className={cn(
              "group relative inline-flex h-10 cursor-pointer items-center gap-2 rounded-full px-5 text-sm font-semibold text-muted-foreground hover:text-foreground",
              "has-checked:bg-primary has-checked:text-primary-foreground",
              "has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring",
            )}
          >
            <input
              type="radio"
              name="billing"
              value={option}
              checked={value === option}
              onChange={() => onChange(option)}
              className="sr-only"
            />
            {t(option)}
            {option === "yearly" && (
              <span className="rounded-full bg-highlight/20 px-2 py-0.5 text-[11px] font-bold text-foreground group-has-checked:bg-primary-foreground/20 group-has-checked:text-primary-foreground">
                {t("save", { percent: savings })}
              </span>
            )}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function Price({ amount, period }: { amount: number; period: string }) {
  const format = useFormatter();

  return (
    <p className="mt-6 flex items-baseline gap-2">
      <span className="font-display text-[44px] leading-none font-extrabold tracking-[-0.04em] tabular-nums md:text-[56px]">
        {format.number(amount, {
          style: "currency",
          currency: plusPrice.currency,
          minimumFractionDigits: 0,
          maximumFractionDigits: Number.isInteger(amount) ? 0 : 2,
        })}
      </span>
      <span className="text-muted-foreground">{period}</span>
    </p>
  );
}

function FeatureCheck({ className }: { className?: string }) {
  return (
    <Check aria-hidden className={cn("mt-0.5 size-4 shrink-0", className)} />
  );
}

function FreeCard() {
  const t = useTranslations("Pricing");
  const session = useSession();
  const signedIn = session.status === "signedIn";

  return (
    <article
      aria-labelledby="plan-free"
      className={cn(card, "w-full border-border bg-card")}
    >
      <h2
        id="plan-free"
        className="font-display text-[28px] leading-none font-extrabold tracking-[-0.03em]"
      >
        {t("freeName")}
      </h2>
      <p className="mt-2 text-muted-foreground">{t("freeTagline")}</p>
      <Price amount={0} period={t("freePeriod")} />
      <p className="mt-2 min-h-5 text-sm text-muted-foreground" />
      <Link
        href={signedIn ? "/feed" : "/sign-up"}
        className={cn(
          pillButton,
          "mt-6 border border-border bg-background hover:bg-muted",
          focusRing,
        )}
      >
        {t(signedIn ? "freeCtaSignedIn" : "freeCta")}
      </Link>
      <h3 className="mt-8 text-sm font-semibold">{t("freeIncludes")}</h3>
      <ul className="mt-3 space-y-2.5 text-sm">
        {freeFeatures.map((id) => (
          <li key={id} className="flex gap-2.5">
            <FeatureCheck className="text-primary" />
            {t(`freeFeatures.${id}`)}
          </li>
        ))}
      </ul>
    </article>
  );
}

function PlusCard({ billing }: { billing: Billing }) {
  const t = useTranslations("Pricing");
  const format = useFormatter();
  const [waitlistOpen, setWaitlistOpen] = useState(false);
  const yearly = billing === "yearly";
  const perMonth = format.number(plusPrice.yearly / 12, {
    style: "currency",
    currency: plusPrice.currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });

  return (
    <article
      aria-labelledby="plan-plus"
      className={cn(
        card,
        "relative isolate w-full overflow-hidden border-primary bg-card shadow-[0_0_0_1px_var(--primary)]",
      )}
    >
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 -z-10 h-48 bg-gradient-to-b from-highlight/15 to-transparent"
      />
      <div className="flex flex-wrap items-center gap-3">
        <h2
          id="plan-plus"
          className="flex items-center gap-2 font-display text-[28px] leading-none font-extrabold tracking-[-0.03em]"
        >
          <Sparkles aria-hidden className="size-6 text-highlight" />
          {t("plusName")}
        </h2>
        <span className="rounded-full bg-muted px-2.5 py-0.5 text-xs font-semibold text-muted-foreground">
          {t("soon")}
        </span>
      </div>
      <p className="mt-2 text-muted-foreground">{t("plusTagline")}</p>
      <Price
        amount={yearly ? plusPrice.yearly : plusPrice.monthly}
        period={t(yearly ? "perYear" : "perMonth")}
      />
      <p
        aria-live="polite"
        className="mt-2 min-h-5 text-sm text-muted-foreground"
      >
        {yearly ? t("yearlyNote", { price: perMonth }) : t("monthlyNote")}
      </p>
      <div className="mt-6">
        {waitlistOpen ? (
          <WaitlistForm />
        ) : (
          <button
            type="button"
            onClick={() => setWaitlistOpen(true)}
            className={cn(
              pillButton,
              "bg-primary text-primary-foreground hover:opacity-90",
              focusRing,
            )}
          >
            {t("waitlistCta")}
          </button>
        )}
      </div>
      <h3 className="mt-8 text-sm font-semibold">{t("plusIncludes")}</h3>
      <ul className="mt-3 space-y-3 text-sm">
        {plusFeatures.map((id) => (
          <li key={id} className="flex gap-2.5">
            <FeatureCheck className="text-highlight" />
            <span>
              <span className="font-semibold">
                {t(`plusFeatures.${id}.name`)}
              </span>
              <span className="block text-muted-foreground">
                {t(`plusFeatures.${id}.detail`)}
              </span>
            </span>
          </li>
        ))}
      </ul>
    </article>
  );
}
