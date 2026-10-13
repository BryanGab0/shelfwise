"use client";

import { MailCheck } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { focusRing } from "@/lib/styles";
import { cn } from "@/lib/utils";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const pillButton =
  "inline-flex h-12 w-full items-center justify-center gap-2 rounded-full px-7 font-semibold";

/**
 * Plus waitlist, simulated on the client: the email is only kept in memory and
 * the confirmation is shown right away.
 */
export function WaitlistForm() {
  const t = useTranslations("Pricing");
  const [email, setEmail] = useState("");
  const [error, setError] = useState<"required" | "invalid" | null>(null);
  const [joined, setJoined] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const joinedRef = useRef<HTMLHeadingElement>(null);

  // The form opens from the "Join the waitlist" button, so focus the field.
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // Move focus to the confirmation so screen readers announce it.
  useEffect(() => {
    if (joined) joinedRef.current?.focus();
  }, [joined]);

  function submit(event: FormEvent) {
    event.preventDefault();
    const value = email.trim();
    const problem = !value
      ? "required"
      : !EMAIL_PATTERN.test(value)
        ? "invalid"
        : null;
    setError(problem);
    if (problem) {
      inputRef.current?.focus();
      return;
    }
    setJoined(value);
  }

  if (joined) {
    return (
      <div className="rounded-xl bg-muted/60 p-4">
        <div className="flex items-center gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-background text-highlight">
            <MailCheck aria-hidden className="size-5" />
          </span>
          <h3
            ref={joinedRef}
            tabIndex={-1}
            className="font-display text-xl font-bold tracking-tight outline-none"
          >
            {t("joinedTitle")}
          </h3>
        </div>
        <p className="mt-3 text-sm break-words">
          {t("joinedBody", { email: joined })}
        </p>
        <p className="mt-2 text-xs text-muted-foreground">
          {t("prototypeNote")}
        </p>
        <button
          type="button"
          onClick={() => {
            setJoined(null);
            setEmail("");
          }}
          className={cn(
            "mt-3 rounded-sm text-sm font-semibold text-primary hover:underline",
            focusRing,
          )}
        >
          {t("changeEmail")}
        </button>
      </div>
    );
  }

  const errorId = "waitlist-email-error";

  return (
    <form
      onSubmit={submit}
      noValidate
      aria-labelledby="waitlist-heading"
      className="rounded-xl bg-muted/60 p-4"
    >
      <h3 id="waitlist-heading" className="font-semibold">
        {t("waitlistTitle")}
      </h3>
      <p className="mt-1 text-sm text-muted-foreground">{t("waitlistHint")}</p>
      <label
        htmlFor="waitlist-email"
        className="mt-4 block text-sm font-semibold"
      >
        {t("emailLabel")}
      </label>
      <input
        ref={inputRef}
        id="waitlist-email"
        name="email"
        type="email"
        inputMode="email"
        autoComplete="email"
        placeholder={t("emailPlaceholder")}
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className={cn(
          "mt-2 h-12 w-full rounded-xl border border-border bg-background px-4 placeholder:text-muted-foreground aria-invalid:border-destructive",
          focusRing,
        )}
      />
      <p
        id={errorId}
        role="alert"
        className="mt-2 text-sm font-medium text-destructive empty:mt-0"
      >
        {error === "required" && t("emailRequired")}
        {error === "invalid" && t("emailInvalid")}
      </p>
      <button
        type="submit"
        className={cn(
          pillButton,
          "mt-3 bg-primary text-primary-foreground hover:opacity-90",
          focusRing,
        )}
      >
        {t("waitlistSubmit")}
      </button>
      <p className="mt-2 text-center text-xs text-muted-foreground">
        {t("prototypeNote")}
      </p>
    </form>
  );
}
