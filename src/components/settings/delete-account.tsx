"use client";

import { TriangleAlert } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { focusRing } from "@/lib/styles";
import { cn } from "@/lib/utils";
import { dangerButton, fieldInput, outlineButton } from "./styles";

type DeleteAccountProps = {
  username: string;
  onDeleted: () => void;
};

const STEPS = 3;

/**
 * Three steps: what is lost, typing the username, a last confirmation.
 * Nothing is deleted; the last step only signs the simulated reader out.
 */
export function DeleteAccount({ username, onDeleted }: DeleteAccountProps) {
  const t = useTranslations("Settings.delete");
  // 0 means the flow has not started.
  const [step, setStep] = useState(0);
  const [typed, setTyped] = useState("");
  const [understood, setUnderstood] = useState(false);
  const [mismatch, setMismatch] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const startRef = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);

  // Move focus to each step's heading; return it to the trigger on cancel.
  useEffect(() => {
    if (step > 0) {
      headingRef.current?.focus();
      wasOpen.current = true;
    } else if (wasOpen.current) {
      startRef.current?.focus();
      wasOpen.current = false;
    }
  }, [step]);

  function cancel() {
    setStep(0);
    setTyped("");
    setUnderstood(false);
    setMismatch(false);
  }

  function confirmUsername() {
    if (typed.trim().toLowerCase() === username.toLowerCase()) {
      setMismatch(false);
      setStep(3);
    } else {
      setMismatch(true);
    }
  }

  if (step === 0) {
    return (
      <div>
        <h3 className="font-semibold">{t("title")}</h3>
        <p className="mt-1 text-sm text-muted-foreground">{t("hint")}</p>
        <button
          ref={startRef}
          type="button"
          onClick={() => setStep(1)}
          className={cn(
            "mt-4 inline-flex h-11 items-center rounded-full border border-destructive px-6 text-sm font-semibold text-destructive hover:bg-destructive/10",
            focusRing,
          )}
        >
          {t("start")}
        </button>
      </div>
    );
  }

  return (
    <div
      role="group"
      aria-labelledby="delete-heading"
      className="rounded-xl border border-destructive/60 bg-destructive/5 p-4 md:p-6"
    >
      <p className="text-sm font-medium text-muted-foreground">
        {t("step", { current: step, total: STEPS })}
      </p>
      <h3
        id="delete-heading"
        ref={headingRef}
        tabIndex={-1}
        className="mt-1 flex items-center gap-2 font-display text-xl font-bold tracking-tight outline-none"
      >
        <TriangleAlert
          aria-hidden
          className="size-5 shrink-0 text-destructive"
        />
        {step === 1 && t("step1Title")}
        {step === 2 && t("step2Title")}
        {step === 3 && t("step3Title")}
      </h3>

      {step === 1 && (
        <>
          <p className="mt-3 text-sm">{t("step1Body")}</p>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm">
            <li>{t("lossProfile")}</li>
            <li>{t("lossShelves")}</li>
            <li>{t("lossReviews")}</li>
            <li>{t("lossFollows")}</li>
          </ul>
          <p className="mt-3 text-sm text-muted-foreground">
            {t("exportFirst")}
          </p>
        </>
      )}

      {step === 2 && (
        <div className="mt-3">
          <label htmlFor="delete-confirm" className="block text-sm">
            {t("typePrompt", { username })}
          </label>
          <input
            id="delete-confirm"
            value={typed}
            autoComplete="off"
            autoCapitalize="none"
            spellCheck={false}
            onChange={(e) => {
              setTyped(e.target.value);
              setMismatch(false);
            }}
            aria-invalid={mismatch ? true : undefined}
            aria-describedby="delete-confirm-error"
            className={cn(fieldInput, "mt-2 sm:max-w-sm")}
          />
          <p
            id="delete-confirm-error"
            role="alert"
            className="mt-2 text-sm font-medium text-destructive empty:mt-0"
          >
            {mismatch ? t("mismatch") : ""}
          </p>
        </div>
      )}

      {step === 3 && (
        <>
          <p className="mt-3 text-sm">{t("step3Body")}</p>
          <label className="mt-4 flex items-start gap-3 text-sm font-medium">
            <input
              type="checkbox"
              checked={understood}
              onChange={(e) => setUnderstood(e.target.checked)}
              className={cn(
                "mt-0.5 size-5 shrink-0 accent-destructive",
                focusRing,
              )}
            />
            {t("understand")}
          </label>
        </>
      )}

      <div className="mt-6 flex flex-wrap items-center gap-3">
        {step < 3 ? (
          <button
            type="button"
            onClick={() => (step === 1 ? setStep(2) : confirmUsername())}
            className={dangerButton}
          >
            {t("continue")}
          </button>
        ) : (
          <button
            type="button"
            disabled={!understood}
            onClick={onDeleted}
            className={dangerButton}
          >
            {t("confirm")}
          </button>
        )}
        {step > 1 && (
          <button
            type="button"
            onClick={() => setStep(step - 1)}
            className={outlineButton}
          >
            {t("back")}
          </button>
        )}
        <button
          type="button"
          onClick={cancel}
          className={cn(
            "ml-auto rounded-sm text-sm font-semibold text-muted-foreground hover:text-foreground",
            focusRing,
          )}
        >
          {t("cancel")}
        </button>
      </div>
    </div>
  );
}
