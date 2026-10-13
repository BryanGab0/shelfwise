"use client";

import { KeyRound } from "lucide-react";
import { useTranslations } from "next-intl";
import { useRef, useState, type FormEvent } from "react";
import { viewerEmail } from "@data/users";
import { SettingsSection } from "./settings-section";
import { EMAIL_PATTERN, fieldInput, primaryButton } from "./styles";
import { cn } from "@/lib/utils";

/** Email address. Sign-in is by magic link, so there is no password to manage. */
export function AccountSection() {
  const t = useTranslations("Settings.account");
  const [email, setEmail] = useState(viewerEmail);
  const [error, setError] = useState<"required" | "invalid" | null>(null);
  const [sentTo, setSentTo] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  function submit(event: FormEvent) {
    event.preventDefault();
    const value = email.trim();
    const problem = !value
      ? "required"
      : !EMAIL_PATTERN.test(value)
        ? "invalid"
        : null;
    setError(problem);
    setSentTo(null);
    if (problem) inputRef.current?.focus();
    else if (value !== viewerEmail) setSentTo(value);
  }

  return (
    <SettingsSection id="account" title={t("title")} hint={t("hint")}>
      <form onSubmit={submit} noValidate className="space-y-4">
        <div>
          <label
            htmlFor="settings-email"
            className="block text-sm font-semibold"
          >
            {t("email")}
          </label>
          <input
            ref={inputRef}
            id="settings-email"
            type="email"
            inputMode="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={error ? true : undefined}
            aria-describedby="settings-email-help"
            className={cn(fieldInput, "mt-2")}
          />
          <p
            id="settings-email-help"
            role={error ? "alert" : undefined}
            className={cn(
              "mt-2 text-sm",
              error ? "font-medium text-destructive" : "text-muted-foreground",
            )}
          >
            {error === "required" && t("emailRequired")}
            {error === "invalid" && t("emailInvalid")}
            {!error && t("emailHint")}
          </p>
        </div>
        <button type="submit" className={primaryButton}>
          {t("changeEmail")}
        </button>
        <p role="status" className="text-sm font-medium text-muted-foreground">
          {sentTo ? t("confirmationSent", { email: sentTo }) : ""}
        </p>
      </form>

      <div className="flex gap-3 rounded-xl bg-muted/60 p-4">
        <KeyRound
          aria-hidden
          className="mt-0.5 size-5 shrink-0 text-highlight"
        />
        <div>
          <p className="font-semibold">{t("magicLinkTitle")}</p>
          <p className="mt-1 text-sm text-muted-foreground">
            {t("magicLinkBody")}
          </p>
        </div>
      </div>
    </SettingsSection>
  );
}
