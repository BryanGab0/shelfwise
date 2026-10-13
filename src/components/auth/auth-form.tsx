"use client";

import { MailCheck } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link } from "@/i18n/navigation";
import { signIn } from "@/lib/session";
import { focusRing } from "@/lib/styles";
import { cn } from "@/lib/utils";
import { AuthCard } from "./auth-shell";
import { GoogleIcon } from "./google-icon";

type Mode = "signIn" | "signUp";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const primaryButton =
  "inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-7 font-semibold text-primary-foreground hover:opacity-90";
const outlineButton =
  "inline-flex h-12 w-full items-center justify-center gap-3 rounded-full border border-border bg-background px-7 font-semibold hover:bg-muted";
const textLink = "font-semibold text-primary hover:underline";

/**
 * Magic link sign-in and sign-up, simulated on the client: no email is sent and
 * "Continue with Google" or opening the link just moves on to the next screen.
 */
export function AuthForm({ mode }: { mode: Mode }) {
  const t = useTranslations("Auth");
  const [email, setEmail] = useState("");
  const [error, setError] = useState<"required" | "invalid" | null>(null);
  const [sentTo, setSentTo] = useState<string | null>(null);
  const [resent, setResent] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const sentHeadingRef = useRef<HTMLHeadingElement>(null);

  const isSignUp = mode === "signUp";
  // A new account goes through onboarding first; a returning reader is signed
  // in as the mock viewer and lands on the feed.
  const nextHref = isSignUp ? "/onboarding" : "/feed";
  const onContinue = isSignUp ? undefined : () => signIn();

  // Move focus to the confirmation so screen readers announce it.
  useEffect(() => {
    if (sentTo) sentHeadingRef.current?.focus();
  }, [sentTo]);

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
    setSentTo(value);
  }

  if (sentTo) {
    return (
      <AuthCard>
        <div className="flex size-12 items-center justify-center rounded-full bg-muted text-highlight">
          <MailCheck aria-hidden className="size-6" />
        </div>
        <h1
          ref={sentHeadingRef}
          tabIndex={-1}
          className="mt-6 font-display text-[32px] leading-[1] font-extrabold tracking-[-0.03em] outline-none"
        >
          {t("sentTitle")}
        </h1>
        <p className="mt-4 text-muted-foreground">
          {t("sentBody", { email: sentTo })}
        </p>
        <p className="mt-2 text-sm text-muted-foreground">{t("sentSpam")}</p>
        <Link
          href={nextHref}
          onClick={onContinue}
          className={cn(primaryButton, "mt-8", focusRing)}
        >
          {t("openLink")}
        </Link>
        <p className="mt-3 text-center text-xs text-muted-foreground">
          {t("prototypeNote")}
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-sm">
          <button
            type="button"
            onClick={() => setResent(true)}
            className={cn(textLink, "rounded-sm", focusRing)}
          >
            {t("resend")}
          </button>
          <button
            type="button"
            onClick={() => {
              setSentTo(null);
              setResent(false);
            }}
            className={cn(textLink, "rounded-sm", focusRing)}
          >
            {t("changeEmail")}
          </button>
        </div>
        <p role="status" className="mt-3 min-h-5 text-sm text-muted-foreground">
          {resent ? t("resent") : ""}
        </p>
      </AuthCard>
    );
  }

  const errorId = "email-error";

  return (
    <AuthCard>
      <h1 className="font-display text-[36px] leading-[0.98] font-extrabold tracking-[-0.035em] text-balance">
        {t(isSignUp ? "signUpTitle" : "signInTitle")}
      </h1>
      <p className="mt-3 text-muted-foreground">
        {t(isSignUp ? "signUpHint" : "signInHint")}
      </p>

      <Link
        href={nextHref}
        onClick={onContinue}
        className={cn(outlineButton, "mt-8", focusRing)}
      >
        <GoogleIcon className="size-5" />
        {t("google")}
      </Link>

      <div className="my-6 flex items-center gap-4 text-sm text-muted-foreground">
        <span aria-hidden className="h-px flex-1 bg-border" />
        {t("or")}
        <span aria-hidden className="h-px flex-1 bg-border" />
      </div>

      <form onSubmit={submit} noValidate>
        <label htmlFor="email" className="text-sm font-semibold">
          {t("emailLabel")}
        </label>
        <input
          ref={inputRef}
          id="email"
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
          className="mt-2 text-sm font-medium text-destructive"
        >
          {error === "required" && t("emailRequired")}
          {error === "invalid" && t("emailInvalid")}
        </p>
        <button type="submit" className={cn(primaryButton, "mt-4", focusRing)}>
          {t("sendLink")}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        {t(isSignUp ? "haveAccount" : "noAccount")}{" "}
        <Link
          href={isSignUp ? "/sign-in" : "/sign-up"}
          className={cn(textLink, "rounded-sm", focusRing)}
        >
          {t(isSignUp ? "metaSignIn" : "createAccount")}
        </Link>
      </p>

      {isSignUp && (
        <p className="mt-6 border-t border-border pt-6 text-center text-xs leading-relaxed text-muted-foreground">
          {t.rich("agree", {
            terms: (chunks) => (
              <Link
                href="/terms"
                className={cn("underline hover:text-foreground", focusRing)}
              >
                {chunks}
              </Link>
            ),
            privacy: (chunks) => (
              <Link
                href="/privacy"
                className={cn("underline hover:text-foreground", focusRing)}
              >
                {chunks}
              </Link>
            ),
          })}
        </p>
      )}
    </AuthCard>
  );
}
