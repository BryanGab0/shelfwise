"use client";

import { Monitor, Moon, Sun, type LucideIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import {
  setTheme,
  useThemePreference,
  type ThemePreference,
} from "@/lib/theme";
import { focusRing } from "@/lib/styles";
import { cn } from "@/lib/utils";
import { InstallRow } from "./install-row";
import { SettingsSection } from "./settings-section";
import { fieldInput } from "./styles";

const THEMES: { value: ThemePreference; icon: LucideIcon }[] = [
  { value: "light", icon: Sun },
  { value: "dark", icon: Moon },
  { value: "system", icon: Monitor },
];

/** Theme (applied right away) and language (English only for now). */
export function PreferencesSection() {
  const t = useTranslations("Settings.preferences");
  const preference = useThemePreference();

  // Roving tabindex radio group: arrows move and select, Tab leaves the group.
  function onKeyDown(event: React.KeyboardEvent, index: number) {
    const step =
      event.key === "ArrowRight" || event.key === "ArrowDown"
        ? 1
        : event.key === "ArrowLeft" || event.key === "ArrowUp"
          ? -1
          : 0;
    if (!step) return;
    event.preventDefault();
    const next = THEMES[(index + step + THEMES.length) % THEMES.length];
    setTheme(next.value);
    document.getElementById(`theme-${next.value}`)?.focus();
  }

  return (
    <SettingsSection id="preferences" title={t("title")} hint={t("hint")}>
      <div>
        <p id="theme-label" className="font-semibold">
          {t("theme")}
        </p>
        <div
          role="radiogroup"
          aria-labelledby="theme-label"
          className="mt-3 grid grid-cols-3 gap-2 sm:max-w-md"
        >
          {THEMES.map(({ value, icon: Icon }, i) => {
            const on = preference === value;
            return (
              <button
                key={value}
                id={`theme-${value}`}
                type="button"
                role="radio"
                aria-checked={on}
                tabIndex={on ? 0 : -1}
                onClick={() => setTheme(value)}
                onKeyDown={(e) => onKeyDown(e, i)}
                className={cn(
                  "flex h-20 flex-col items-center justify-center gap-1.5 rounded-xl border border-border text-sm font-semibold hover:border-primary hover:bg-muted aria-checked:border-primary aria-checked:bg-primary aria-checked:text-primary-foreground",
                  focusRing,
                )}
              >
                <Icon aria-hidden className="size-5" />
                {t(`themes.${value}`)}
              </button>
            );
          })}
        </div>
        <p className="mt-2 text-sm text-muted-foreground">{t("themeHint")}</p>
      </div>

      <div>
        <label htmlFor="settings-language" className="block font-semibold">
          {t("language")}
        </label>
        <select
          id="settings-language"
          defaultValue="en"
          aria-describedby="settings-language-help"
          className={cn(fieldInput, "mt-3 sm:max-w-xs")}
        >
          <option value="en">{t("english")}</option>
        </select>
        <p
          id="settings-language-help"
          className="mt-2 text-sm text-muted-foreground"
        >
          {t("languageHint")}
        </p>
      </div>

      <InstallRow />
    </SettingsSection>
  );
}
