"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { SettingsSection } from "./settings-section";
import { SwitchRow } from "./switch-row";

/** Who can see the profile and its reading stats. Applied right away. */
export function PrivacySection() {
  const t = useTranslations("Settings.privacy");
  const [isPublic, setIsPublic] = useState(true);
  const [showStats, setShowStats] = useState(true);

  return (
    <SettingsSection id="privacy" title={t("title")} hint={t("hint")}>
      <SwitchRow
        label={t("publicProfile")}
        description={isPublic ? t("publicOn") : t("publicOff")}
        checked={isPublic}
        onChange={setIsPublic}
      />
      <hr className="border-border" />
      <SwitchRow
        label={t("showStats")}
        description={showStats ? t("statsOn") : t("statsOff")}
        checked={showStats}
        onChange={setShowStats}
      />
      <p className="text-xs text-muted-foreground">{t("prototypeNote")}</p>
    </SettingsSection>
  );
}
