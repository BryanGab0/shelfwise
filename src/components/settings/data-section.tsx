"use client";

import { Download, FileUp } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState, type FormEvent } from "react";
import type { User } from "@data/users";
import { DeleteAccount } from "./delete-account";
import { SettingsSection } from "./settings-section";
import { outlineButton, primaryButton } from "./styles";

type DataSectionProps = {
  viewer: User;
  onDeleted: () => void;
};

function formatSize(bytes: number) {
  return bytes < 1024 * 1024
    ? `${Math.max(1, Math.round(bytes / 1024))} KB`
    : `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

/** Goodreads import (upload UI only), data export and account deletion. */
export function DataSection({ viewer, onDeleted }: DataSectionProps) {
  const t = useTranslations("Settings.data");
  const [file, setFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState(false);
  const [imported, setImported] = useState(false);
  const [exported, setExported] = useState(false);

  function pick(picked: File | undefined) {
    setImported(false);
    if (!picked) return;
    const isCsv = picked.name.toLowerCase().endsWith(".csv");
    setFileError(!isCsv);
    setFile(isCsv ? picked : null);
  }

  function submitImport(event: FormEvent) {
    event.preventDefault();
    if (!file) {
      setFileError(true);
      return;
    }
    setImported(true);
  }

  return (
    <SettingsSection id="data" title={t("title")} hint={t("hint")}>
      <form onSubmit={submitImport} noValidate>
        <h3 className="font-semibold">{t("importTitle")}</h3>
        <p className="mt-1 text-sm text-muted-foreground">{t("importHint")}</p>
        <label
          htmlFor="settings-import"
          className="mt-4 block text-sm font-semibold"
        >
          {t("importLabel")}
        </label>
        <input
          id="settings-import"
          type="file"
          accept=".csv,text/csv"
          onChange={(e) => pick(e.target.files?.[0])}
          aria-invalid={fileError ? true : undefined}
          aria-describedby="settings-import-help"
          className="mt-2 block w-full rounded-xl border border-dashed border-border bg-background p-3 text-sm file:mr-3 file:h-9 file:cursor-pointer file:rounded-full file:border-0 file:bg-muted file:px-4 file:text-sm file:font-semibold file:text-foreground hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring aria-invalid:border-destructive"
        />
        <p
          id="settings-import-help"
          role={fileError ? "alert" : undefined}
          className={
            fileError
              ? "mt-2 text-sm font-medium text-destructive"
              : "mt-2 text-sm text-muted-foreground"
          }
        >
          {fileError
            ? t("importInvalid")
            : file
              ? t("importSelected", {
                  name: file.name,
                  size: formatSize(file.size),
                })
              : t("importHelp")}
        </p>
        <button type="submit" className={`${primaryButton} mt-3`}>
          <FileUp aria-hidden className="size-4" />
          {t("importButton")}
        </button>
        <p role="status" className="mt-2 text-sm font-medium">
          {imported ? t("importDone", { name: file?.name ?? "" }) : ""}
        </p>
      </form>

      <hr className="border-border" />

      <div>
        <h3 className="font-semibold">{t("exportTitle")}</h3>
        <p className="mt-1 text-sm text-muted-foreground">{t("exportHint")}</p>
        <button
          type="button"
          onClick={() => setExported(true)}
          className={`${outlineButton} mt-4`}
        >
          <Download aria-hidden className="size-4" />
          {t("exportButton")}
        </button>
        <p role="status" className="mt-2 text-sm font-medium">
          {exported ? t("exportDone") : ""}
        </p>
      </div>

      <hr className="border-border" />

      <DeleteAccount username={viewer.username} onDeleted={onDeleted} />

      <p className="text-xs text-muted-foreground">{t("prototypeNote")}</p>
    </SettingsSection>
  );
}
