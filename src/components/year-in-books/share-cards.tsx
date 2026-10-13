"use client";

import { toBlob } from "html-to-image";
import { Download, Loader2, Share2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { useRef, useState } from "react";
import type { User } from "@data/users";
import { focusRing } from "@/lib/styles";
import { cn } from "@/lib/utils";
import type { YearInBooks } from "@/lib/year-in-books";
import {
  STORY_WIDTH,
  StoryCard,
  storyCards,
  type StoryCardId,
} from "./story-card";

/** Exported image width; the height follows the 9:16 card. */
const EXPORT_WIDTH = 1080;

type Action = { card: StoryCardId; kind: "share" | "download" };

type ShareCardsProps = {
  user: User;
  recap: YearInBooks;
};

/**
 * The story cards in a swipeable row, each with Share and Download. Share
 * uses the Web Share API with the image when the browser supports files,
 * then a link share, and copies the link as a last resort.
 */
export function ShareCards({ user, recap }: ShareCardsProps) {
  const t = useTranslations("YearInBooks");
  const refs = useRef<Partial<Record<StoryCardId, HTMLDivElement | null>>>({});
  const [busy, setBusy] = useState<Action | null>(null);
  const [status, setStatus] = useState("");

  async function renderImage(card: StoryCardId) {
    const node = refs.current[card];
    if (!node) throw new Error("Missing card");
    await document.fonts.ready;
    const blob = await toBlob(node, {
      pixelRatio: EXPORT_WIDTH / STORY_WIDTH,
      backgroundColor: getComputedStyle(node).backgroundColor,
    });
    if (!blob) throw new Error("Empty image");
    const name = t("fileName", {
      username: user.username.replace(/[^a-z0-9]+/gi, "-"),
      year: recap.year,
      card,
    });
    return new File([blob], `${name}.png`, { type: "image/png" });
  }

  async function run(action: Action) {
    setBusy(action);
    setStatus(t("preparing"));
    try {
      const file = await renderImage(action.card);
      if (action.kind === "download") {
        download(file);
        setStatus(t("downloaded"));
      } else {
        setStatus(await share(file));
      }
    } catch (error) {
      setStatus(
        error instanceof DOMException && error.name === "AbortError"
          ? ""
          : t("failed"),
      );
    } finally {
      setBusy(null);
    }
  }

  async function share(file: File) {
    const data = {
      title: t("shareText", { name: user.displayName, year: recap.year }),
      url: window.location.href,
    };
    if (navigator.canShare?.({ files: [file] })) {
      await navigator.share({ ...data, files: [file] });
      return t("shared");
    }
    if (navigator.share) {
      await navigator.share(data);
      return t("shared");
    }
    await navigator.clipboard.writeText(data.url);
    return t("copied");
  }

  return (
    <div>
      <ul className="relative -mx-4 no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:px-6 md:mx-0 md:px-0 lg:justify-center">
        {storyCards.map((card) => (
          <li key={card} className="shrink-0 snap-center">
            <figure>
              <div
                aria-hidden
                className="overflow-hidden rounded-2xl shadow-[0_24px_48px_-24px_rgba(0,0,0,0.45)] ring-1 ring-border"
              >
                <StoryCard
                  id={card}
                  user={user}
                  recap={recap}
                  ref={(node) => {
                    refs.current[card] = node;
                  }}
                />
              </div>
              <figcaption className="mt-3 text-sm font-semibold">
                {t(`cards.${card}`)}
              </figcaption>
            </figure>
            <div className="mt-2 flex gap-2">
              {(["share", "download"] as const).map((kind) => {
                const Icon = kind === "share" ? Share2 : Download;
                const loading = busy?.card === card && busy.kind === kind;
                return (
                  <button
                    key={kind}
                    type="button"
                    disabled={busy !== null}
                    onClick={() => run({ card, kind })}
                    className={cn(
                      "inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full text-sm font-semibold transition-colors disabled:opacity-60",
                      kind === "share"
                        ? "bg-primary text-primary-foreground hover:opacity-90"
                        : "border border-border bg-card hover:bg-muted",
                      focusRing,
                    )}
                  >
                    {loading ? (
                      <Loader2 aria-hidden className="size-4 animate-spin" />
                    ) : (
                      <Icon aria-hidden className="size-4" />
                    )}
                    {t(kind)}
                    <span className="sr-only">: {t(`cards.${card}`)}</span>
                  </button>
                );
              })}
            </div>
          </li>
        ))}
      </ul>
      <p role="status" className="mt-3 min-h-5 text-sm text-muted-foreground">
        {status}
      </p>
    </div>
  );
}

function download(file: File) {
  const url = URL.createObjectURL(file);
  const link = document.createElement("a");
  link.href = url;
  link.download = file.name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
