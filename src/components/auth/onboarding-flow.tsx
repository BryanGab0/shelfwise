"use client";

import { Check } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { genres, moods } from "@data/books";
import { useRouter } from "@/i18n/navigation";
import { signIn } from "@/lib/session";
import { focusRing } from "@/lib/styles";
import { cn } from "@/lib/utils";
import { AuthCard } from "./auth-shell";

const STEPS = ["genres", "moods", "goal"] as const;
const GOAL_PRESETS = [12, 24, 52] as const;
const MAX_GOAL = 365;

function toggle<T>(list: T[], item: T) {
  return list.includes(item) ? list.filter((i) => i !== item) : [...list, item];
}

function ChoiceChips({
  labelledBy,
  options,
  selected,
  onToggle,
}: {
  labelledBy: string;
  options: { value: string; label: string }[];
  selected: string[];
  onToggle: (value: string) => void;
}) {
  return (
    <ul aria-labelledby={labelledBy} className="flex flex-wrap gap-2">
      {options.map(({ value, label }) => {
        const on = selected.includes(value);
        return (
          <li key={value}>
            <button
              type="button"
              aria-pressed={on}
              onClick={() => onToggle(value)}
              className={cn(
                "inline-flex h-11 items-center gap-2 rounded-full border border-border px-5 font-medium hover:border-primary hover:bg-muted aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground",
                focusRing,
              )}
            >
              {on && <Check aria-hidden className="-ml-1 size-4" />}
              {label}
            </button>
          </li>
        );
      })}
    </ul>
  );
}

/**
 * Three-step setup after sign-up: favorite genres, moods and an optional yearly
 * goal. Nothing is saved; the choices only live in this component.
 */
export function OnboardingFlow({ year }: { year: number }) {
  const t = useTranslations("Onboarding");
  const tGenres = useTranslations("Genres");
  const tMoods = useTranslations("Moods");
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [pickedGenres, setPickedGenres] = useState<string[]>([]);
  const [pickedMoods, setPickedMoods] = useState<string[]>([]);
  const [goal, setGoal] = useState("");
  const [goalError, setGoalError] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const firstRender = useRef(true);

  // Announce each new step by moving focus to its heading.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    headingRef.current?.focus();
  }, [step]);

  const current = STEPS[step];
  const isLast = step === STEPS.length - 1;
  const goalNumber = Number(goal);
  const goalValid =
    goal === "" ||
    (Number.isInteger(goalNumber) && goalNumber >= 1 && goalNumber <= MAX_GOAL);

  function next() {
    if (isLast) {
      if (!goalValid) {
        setGoalError(true);
        return;
      }
      finish();
      return;
    }
    setStep(step + 1);
  }

  function skip() {
    if (isLast) finish();
    else setStep(step + 1);
  }

  // The new account is now signed in. It follows no one yet, so the feed
  // opens on its empty state with readers to follow.
  function finish() {
    signIn([]);
    router.push("/feed");
  }

  const titleId = "onboarding-title";
  const count = current === "genres" ? pickedGenres.length : pickedMoods.length;

  return (
    <AuthCard className="max-w-xl">
      <div
        role="progressbar"
        aria-label={t("progressLabel")}
        aria-valuemin={1}
        aria-valuemax={STEPS.length}
        aria-valuenow={step + 1}
        aria-valuetext={t("stepLabel", {
          current: step + 1,
          total: STEPS.length,
        })}
        className="flex gap-2"
      >
        {STEPS.map((name, i) => (
          <span
            key={name}
            aria-hidden
            className={cn(
              "h-1.5 flex-1 rounded-full bg-border",
              i <= step && "bg-primary",
            )}
          />
        ))}
      </div>
      <p className="mt-3 text-sm font-medium text-muted-foreground">
        {t("stepLabel", { current: step + 1, total: STEPS.length })}
      </p>

      <h1
        id={titleId}
        ref={headingRef}
        tabIndex={-1}
        className="mt-4 font-display text-[32px] leading-[1] font-extrabold tracking-[-0.03em] text-balance outline-none md:text-[36px]"
      >
        {current === "genres" && t("genresTitle")}
        {current === "moods" && t("moodsTitle")}
        {current === "goal" && t("goalTitle", { year })}
      </h1>
      <p className="mt-3 text-muted-foreground">
        {current === "genres" && t("genresHint")}
        {current === "moods" && t("moodsHint")}
        {current === "goal" && t("goalHint")}
      </p>

      <div className="mt-8">
        {current === "genres" && (
          <ChoiceChips
            labelledBy={titleId}
            options={genres.map((g) => ({ value: g, label: tGenres(g) }))}
            selected={pickedGenres}
            onToggle={(v) => setPickedGenres(toggle(pickedGenres, v))}
          />
        )}
        {current === "moods" && (
          <ChoiceChips
            labelledBy={titleId}
            options={moods.map((m) => ({ value: m, label: tMoods(m) }))}
            selected={pickedMoods}
            onToggle={(v) => setPickedMoods(toggle(pickedMoods, v))}
          />
        )}
        {current === "goal" && (
          <div>
            <ul aria-label={t("goalPresets")} className="flex flex-wrap gap-2">
              {GOAL_PRESETS.map((n) => (
                <li key={n}>
                  <button
                    type="button"
                    aria-pressed={goal === String(n)}
                    onClick={() => {
                      setGoal(String(n));
                      setGoalError(false);
                    }}
                    className={cn(
                      "inline-flex h-11 items-center rounded-full border border-border px-5 font-medium tabular-nums hover:border-primary hover:bg-muted aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground",
                      focusRing,
                    )}
                  >
                    {t("goalPreset", { count: n })}
                  </button>
                </li>
              ))}
            </ul>
            <label htmlFor="goal" className="mt-6 block text-sm font-semibold">
              {t("goalLabel")}
            </label>
            <input
              id="goal"
              type="number"
              inputMode="numeric"
              min={1}
              max={MAX_GOAL}
              value={goal}
              onChange={(e) => {
                setGoal(e.target.value);
                setGoalError(false);
              }}
              aria-invalid={goalError ? true : undefined}
              aria-describedby="goal-help"
              className={cn(
                "mt-2 h-12 w-40 rounded-xl border border-border bg-background px-4 tabular-nums aria-invalid:border-destructive",
                focusRing,
              )}
            />
            <p
              id="goal-help"
              role={goalError ? "alert" : undefined}
              className={cn(
                "mt-2 min-h-5 text-sm",
                goalError
                  ? "font-medium text-destructive"
                  : "text-muted-foreground",
              )}
            >
              {goalError
                ? t("goalInvalid")
                : goalValid && goal !== ""
                  ? t("goalPace", {
                      pace: Math.round((goalNumber / 12) * 10) / 10,
                    })
                  : ""}
            </p>
          </div>
        )}
      </div>

      {current !== "goal" && (
        <p aria-live="polite" className="mt-4 text-sm text-muted-foreground">
          {t("selected", { count })}
        </p>
      )}

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={next}
          className={cn(
            "inline-flex h-12 items-center rounded-full bg-primary px-7 font-semibold text-primary-foreground hover:opacity-90",
            focusRing,
          )}
        >
          {isLast ? t("finish") : t("continue")}
        </button>
        {step > 0 && (
          <button
            type="button"
            onClick={() => setStep(step - 1)}
            className={cn(
              "inline-flex h-12 items-center rounded-full border border-border px-6 font-semibold hover:bg-muted",
              focusRing,
            )}
          >
            {t("back")}
          </button>
        )}
        <button
          type="button"
          onClick={skip}
          className={cn(
            "ml-auto rounded-sm text-sm font-semibold text-muted-foreground hover:text-foreground",
            focusRing,
          )}
        >
          {t("skip")}
        </button>
      </div>
    </AuthCard>
  );
}
