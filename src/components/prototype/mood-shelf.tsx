"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { moods, type Mood } from "@data/books";
import { getBooksByMood } from "@/lib/books";
import { cn } from "@/lib/utils";
import { Shelf } from "./reading-room-shelf";

const moodDots: Record<Mood, string> = {
  adventurous: "#C9822B",
  dark: "#3E3A4F",
  emotional: "#B5546B",
  funny: "#D9B44A",
  hopeful: "#6E9F6A",
  mysterious: "#4F6D8F",
  reflective: "#8C8577",
  tense: "#A2453A",
};

/** Mood picker that restocks the shelf below it. */
export function MoodShelf() {
  const t = useTranslations("Prototype");
  const [mood, setMood] = useState<Mood>("hopeful");
  const matches = getBooksByMood(mood);

  return (
    <div>
      <fieldset>
        <legend className="sr-only">{t("readingRoom.moodGroup")}</legend>
        <div className="flex flex-wrap gap-2">
          {moods.map((m) => (
            <label
              key={m}
              className={cn(
                "inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border border-input px-4 text-[15px] font-medium transition-colors hover:border-foreground/40",
                "has-checked:border-primary has-checked:bg-primary has-checked:text-primary-foreground",
                "has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring",
              )}
            >
              <input
                type="radio"
                name="mood"
                value={m}
                checked={mood === m}
                onChange={() => setMood(m)}
                className="sr-only"
              />
              <span
                aria-hidden
                className="size-2.5 rounded-full ring-1 ring-foreground/20"
                style={{ backgroundColor: moodDots[m] }}
              />
              {t(`moods.${m}`)}
            </label>
          ))}
        </div>
      </fieldset>
      <p aria-live="polite" className="mt-8 mb-4 text-sm text-muted-foreground">
        {t("readingRoom.moodResult", {
          count: matches.length,
          mood: t(`moods.${mood}`),
        })}
      </p>
      <Shelf
        key={mood}
        books={matches}
        className="motion-safe:animate-in motion-safe:duration-500 motion-safe:fade-in"
      />
    </div>
  );
}
