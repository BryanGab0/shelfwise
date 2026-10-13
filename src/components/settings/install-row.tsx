"use client";

import { Download } from "lucide-react";
import { useTranslations } from "next-intl";
import { promptInstall, useCanInstall } from "@/lib/install";
import { cn } from "@/lib/utils";
import { outlineButton } from "./styles";

/** Offers to install the app, only while the browser allows it. */
export function InstallRow() {
  const t = useTranslations("Settings.preferences");
  const canInstall = useCanInstall();

  if (!canInstall) return null;

  return (
    <div>
      <p className="font-semibold">{t("install")}</p>
      <button
        type="button"
        onClick={promptInstall}
        className={cn(outlineButton, "mt-3 gap-2")}
      >
        <Download aria-hidden className="size-4" />
        {t("installButton")}
      </button>
      <p className="mt-2 text-sm text-muted-foreground">{t("installHint")}</p>
    </div>
  );
}
