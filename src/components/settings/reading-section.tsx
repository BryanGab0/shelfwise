"use client";

import { useTranslations } from "next-intl";
import { useState, type FormEvent } from "react";
import { genres, moods } from "@data/books";
import type { User } from "@data/users";
import { ChoiceChips, toggle } from "@/components/choice-chips";
import { focusRing } from "@/lib/styles";
import { cn } from "@/lib/utils";
import { SaveStatus, SettingsSection } from "./settings-section";
import { fieldInput, primaryButton } from "./styles";

const GOAL_PRESETS = [12, 24, 52] as const;
const MAX_GOAL = 365;

/** Yearly goal plus the favorite genres and moods picked during onboarding. */
export function ReadingSection({ viewer }: { viewer: User }) {
  const t = useTranslations("Settings.reading");
  const tOnboarding = useTranslations("Onboarding");
  const tGenres = useTranslations("Genres");
  const tMoods = useTranslations("Moods");
  const [goal, setGoal] = useState(String(viewer.readingGoal.target));
  const [goalError, setGoalError] = useState(false);
  const [pickedGenres, setPickedGenres] = useState<string[]>([
    "science-fiction",
    "fantasy",
  ]);
  const [pickedMoods, setPickedMoods] = useState<string[]>(["adventurous"]);
  const [saved, setSaved] = useState(false);

  const goalNumber = Number(goal);
  const goalValid =
    goal === "" ||
    (Number.isInteger(goalNumber) && goalNumber >= 1 && goalNumber <= MAX_GOAL);

  function submit(event: FormEvent) {
    event.preventDefault();
    setGoalError(!goalValid);
    setSaved(goalValid);
  }

  return (
    <SettingsSection id="reading" title={t("title")} hint={t("hint")}>
      <form onSubmit={submit} noValidate className="space-y-8">
        <div>
          <h3 className="font-semibold">
            {t("goalTitle", { year: viewer.readingGoal.year })}
          </h3>
          <ul
            aria-label={tOnboarding("goalPresets")}
            className="mt-3 flex flex-wrap gap-2"
          >
            {GOAL_PRESETS.map((n) => (
              <li key={n}>
                <button
                  type="button"
                  aria-pressed={goal === String(n)}
                  onClick={() => {
                    setGoal(String(n));
                    setGoalError(false);
                    setSaved(false);
                  }}
                  className={cn(
                    "inline-flex h-11 items-center rounded-full border border-border px-5 font-medium tabular-nums hover:border-primary hover:bg-muted aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground",
                    focusRing,
                  )}
                >
                  {tOnboarding("goalPreset", { count: n })}
                </button>
              </li>
            ))}
          </ul>
          <label
            htmlFor="settings-goal"
            className="mt-5 block text-sm font-semibold"
          >
            {tOnboarding("goalLabel")}
          </label>
          <input
            id="settings-goal"
            type="number"
            inputMode="numeric"
            min={1}
            max={MAX_GOAL}
            value={goal}
            onChange={(e) => {
              setGoal(e.target.value);
              setGoalError(false);
              setSaved(false);
            }}
            aria-invalid={goalError ? true : undefined}
            aria-describedby="settings-goal-help"
            className={cn(fieldInput, "mt-2 w-40 tabular-nums")}
          />
          <p
            id="settings-goal-help"
            role={goalError ? "alert" : undefined}
            className={cn(
              "mt-2 min-h-5 text-sm",
              goalError
                ? "font-medium text-destructive"
                : "text-muted-foreground",
            )}
          >
            {goalError
              ? tOnboarding("goalInvalid")
              : goalValid && goal !== ""
                ? tOnboarding("goalPace", {
                    pace: Math.round((goalNumber / 12) * 10) / 10,
                  })
                : t("goalEmpty")}
          </p>
        </div>

        <div>
          <h3 id="settings-genres" className="font-semibold">
            {t("genres")}
          </h3>
          <p className="mt-1 mb-3 text-sm text-muted-foreground">
            {t("genresHint")}
          </p>
          <ChoiceChips
            labelledBy="settings-genres"
            options={genres.map((g) => ({ value: g, label: tGenres(g) }))}
            selected={pickedGenres}
            onToggle={(v) => {
              setPickedGenres(toggle(pickedGenres, v));
              setSaved(false);
            }}
          />
        </div>

        <div>
          <h3 id="settings-moods" className="font-semibold">
            {t("moods")}
          </h3>
          <p className="mt-1 mb-3 text-sm text-muted-foreground">
            {t("moodsHint")}
          </p>
          <ChoiceChips
            labelledBy="settings-moods"
            options={moods.map((m) => ({ value: m, label: tMoods(m) }))}
            selected={pickedMoods}
            onToggle={(v) => {
              setPickedMoods(toggle(pickedMoods, v));
              setSaved(false);
            }}
          />
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <button type="submit" className={primaryButton}>
            {t("save")}
          </button>
          <SaveStatus message={saved ? t("saved") : ""} />
        </div>
      </form>
    </SettingsSection>
  );
}
