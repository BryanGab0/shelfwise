"use client";

import type { User } from "@/types";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { Link } from "@/i18n/navigation";
import { signOut, useSession } from "@/lib/session";
import { focusRing } from "@/lib/styles";
import { cn } from "@/lib/utils";
import { AccountSection } from "./account-section";
import { DataSection } from "./data-section";
import { PreferencesSection } from "./preferences-section";
import { PrivacySection } from "./privacy-section";
import { ProfileSection } from "./profile-section";
import { ReadingSection } from "./reading-section";
import { primaryButton, outlineButton } from "./styles";

const SECTIONS = [
  "profile",
  "account",
  "reading",
  "preferences",
  "privacy",
  "data",
] as const;

/** Settings for the simulated session: signed out, loading or the full form set. */
export function SettingsView({
  viewer,
  email,
}: {
  viewer?: User;
  email: string;
}) {
  const t = useTranslations("Settings");
  const session = useSession();
  const [deleted, setDeleted] = useState(false);

  // Checked first: deleting also ends the session, which would otherwise show
  // the signed-out card instead of the goodbye message.
  if (deleted) return <Deleted />;
  if (session.status === "loading") {
    return (
      <div aria-busy className="max-w-2xl">
        <p role="status" className="sr-only">
          {t("loading")}
        </p>
        <div
          aria-hidden
          className="h-64 rounded-2xl bg-muted motion-safe:animate-pulse"
        />
      </div>
    );
  }
  if (session.status === "signedOut" || !viewer) return <SignedOut />;

  return (
    <div className="md:grid md:grid-cols-[200px_minmax(0,1fr)] md:gap-10 lg:grid-cols-[220px_minmax(0,1fr)]">
      <nav
        aria-label={t("sections")}
        className="md:sticky md:top-24 md:self-start"
      >
        <ul className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-4 md:mx-0 md:flex-col md:gap-1 md:overflow-visible md:px-0 md:pb-0">
          {SECTIONS.map((id) => (
            <li key={id} className="shrink-0">
              <a
                href={`#${id}`}
                className={cn(
                  "inline-flex h-10 items-center rounded-full border border-border px-4 text-sm font-semibold hover:bg-muted md:w-full md:rounded-lg md:border-0 md:px-3",
                  focusRing,
                )}
              >
                {t(`nav.${id}`)}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="max-w-2xl space-y-6 md:max-w-none">
        <ProfileSection viewer={viewer} />
        <AccountSection email={email} />
        <ReadingSection viewer={viewer} />
        <PreferencesSection />
        <PrivacySection />
        <DataSection
          viewer={viewer}
          onDeleted={() => {
            setDeleted(true);
            signOut();
            window.scrollTo({ top: 0 });
          }}
        />
      </div>
    </div>
  );
}

function SignedOut() {
  const t = useTranslations();

  return (
    <section
      aria-labelledby="signed-out-title"
      className="max-w-xl rounded-2xl border border-border bg-card p-6 md:p-8"
    >
      <h2
        id="signed-out-title"
        className="font-display text-[28px] leading-tight font-bold tracking-[-0.025em]"
      >
        {t("Settings.signedOutTitle")}
      </h2>
      <p className="mt-2 text-muted-foreground">
        {t("Settings.signedOutBody")}
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link href="/sign-in" className={primaryButton}>
          {t("Common.signIn")}
        </Link>
        <Link href="/sign-up" className={outlineButton}>
          {t("Common.signUp")}
        </Link>
      </div>
    </section>
  );
}

function Deleted() {
  const t = useTranslations("Settings.delete");

  return (
    <section
      aria-labelledby="deleted-title"
      className="max-w-xl rounded-2xl border border-border bg-card p-6 md:p-8"
    >
      <h2
        id="deleted-title"
        className="font-display text-[28px] leading-tight font-bold tracking-[-0.025em]"
      >
        {t("doneTitle")}
      </h2>
      <p className="mt-2 text-muted-foreground">{t("doneBody")}</p>
      <Link href="/" className={`${primaryButton} mt-6`}>
        {t("goHome")}
      </Link>
    </section>
  );
}
