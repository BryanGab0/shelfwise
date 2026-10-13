"use client";

import { Trash2, Upload } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState, type FormEvent } from "react";
import type { User } from "@data/users";
import { UserAvatar } from "@/components/user-avatar";
import { focusRing } from "@/lib/styles";
import { cn } from "@/lib/utils";
import { SaveStatus, SettingsSection } from "./settings-section";
import { fieldInput, outlineButton, primaryButton } from "./styles";

const AVATAR_COLORS = [
  "#0F766E",
  "#2F6690",
  "#B5446E",
  "#8E5572",
  "#3A7D44",
  "#B45309",
] as const;
const BIO_MAX = 300;
const USERNAME_PATTERN = /^[a-z0-9._]{3,30}$/i;

type Errors = { name?: boolean; username?: "invalid" };

/** Name, username, bio and avatar. Nothing is saved; the form only keeps state. */
export function ProfileSection({ viewer }: { viewer: User }) {
  const t = useTranslations("Settings.profile");
  const [name, setName] = useState(viewer.displayName);
  const [username, setUsername] = useState(viewer.username);
  const [bio, setBio] = useState(viewer.bio);
  const [color, setColor] = useState<string>(viewer.avatarColor);
  const [photo, setPhoto] = useState<string | null>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [saved, setSaved] = useState(false);
  const nameRef = useRef<HTMLInputElement>(null);
  const usernameRef = useRef<HTMLInputElement>(null);

  // Release the preview URL when it is replaced or the section unmounts.
  useEffect(() => {
    return () => {
      if (photo) URL.revokeObjectURL(photo);
    };
  }, [photo]);

  function pickPhoto(file: File | undefined) {
    if (!file || !file.type.startsWith("image/")) return;
    setPhoto(URL.createObjectURL(file));
    setSaved(false);
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    const next: Errors = {};
    if (!name.trim()) next.name = true;
    if (!USERNAME_PATTERN.test(username.trim())) next.username = "invalid";
    setErrors(next);
    setSaved(false);
    if (next.name) nameRef.current?.focus();
    else if (next.username) usernameRef.current?.focus();
    else setSaved(true);
  }

  const preview = {
    ...viewer,
    displayName: name.trim() || " ",
    avatarColor: color,
  };

  return (
    <SettingsSection id="profile" title={t("title")} hint={t("hint")}>
      <form onSubmit={submit} noValidate className="space-y-6">
        <fieldset className="space-y-4">
          <legend className="text-sm font-semibold">{t("avatar")}</legend>
          <div className="flex flex-wrap items-center gap-5">
            {photo ? (
              // eslint-disable-next-line @next/next/no-img-element -- local preview of a chosen file
              <img
                src={photo}
                alt=""
                className="size-20 shrink-0 rounded-full object-cover"
              />
            ) : (
              <UserAvatar user={preview} className="size-20 text-2xl" />
            )}
            <div className="flex flex-wrap gap-3">
              <label
                className={cn(
                  outlineButton,
                  "cursor-pointer has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring",
                )}
              >
                <Upload aria-hidden className="size-4" />
                {t("upload")}
                <input
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  onChange={(e) => pickPhoto(e.target.files?.[0])}
                />
              </label>
              {photo && (
                <button
                  type="button"
                  onClick={() => setPhoto(null)}
                  className={outlineButton}
                >
                  <Trash2 aria-hidden className="size-4" />
                  {t("removePhoto")}
                </button>
              )}
            </div>
          </div>
          {!photo && (
            <div
              role="radiogroup"
              aria-label={t("color")}
              className="flex gap-2"
            >
              {AVATAR_COLORS.map((value, i) => (
                <button
                  key={value}
                  type="button"
                  role="radio"
                  aria-checked={color === value}
                  aria-label={t("colorOption", { number: i + 1 })}
                  onClick={() => setColor(value)}
                  className={cn(
                    "size-9 rounded-full ring-offset-2 ring-offset-card aria-checked:ring-2 aria-checked:ring-foreground",
                    focusRing,
                  )}
                  style={{ backgroundColor: value }}
                />
              ))}
            </div>
          )}
          <p className="text-sm text-muted-foreground">{t("avatarHint")}</p>
        </fieldset>

        <div>
          <label
            htmlFor="settings-name"
            className="block text-sm font-semibold"
          >
            {t("name")}
          </label>
          <input
            ref={nameRef}
            id="settings-name"
            value={name}
            autoComplete="name"
            onChange={(e) => setName(e.target.value)}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? "settings-name-error" : undefined}
            className={cn(fieldInput, "mt-2")}
          />
          {errors.name && (
            <p
              id="settings-name-error"
              role="alert"
              className="mt-2 text-sm font-medium text-destructive"
            >
              {t("nameRequired")}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="settings-username"
            className="block text-sm font-semibold"
          >
            {t("username")}
          </label>
          <div className="relative mt-2">
            <span
              aria-hidden
              className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-muted-foreground"
            >
              @
            </span>
            <input
              ref={usernameRef}
              id="settings-username"
              value={username}
              autoComplete="username"
              autoCapitalize="none"
              spellCheck={false}
              onChange={(e) => setUsername(e.target.value)}
              aria-invalid={errors.username ? true : undefined}
              aria-describedby="settings-username-help"
              className={cn(fieldInput, "pl-9")}
            />
          </div>
          <p
            id="settings-username-help"
            role={errors.username ? "alert" : undefined}
            className={cn(
              "mt-2 text-sm",
              errors.username
                ? "font-medium text-destructive"
                : "text-muted-foreground",
            )}
          >
            {errors.username ? t("usernameInvalid") : t("usernameHint")}
          </p>
        </div>

        <div>
          <label htmlFor="settings-bio" className="block text-sm font-semibold">
            {t("bio")}
          </label>
          <textarea
            id="settings-bio"
            value={bio}
            rows={4}
            maxLength={BIO_MAX}
            onChange={(e) => setBio(e.target.value)}
            aria-describedby="settings-bio-count"
            className={cn(fieldInput, "mt-2 h-auto py-3")}
          />
          <p
            id="settings-bio-count"
            className="mt-2 text-sm text-muted-foreground tabular-nums"
          >
            {t("bioCount", { count: bio.length, max: BIO_MAX })}
          </p>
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
