"use client";

import { Star, StarHalf } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type RatingHistogramProps = {
  distribution: { rating: number; count: number }[];
};

/**
 * Half-star rating bars. Hovering, tapping or focusing a bar shows a tooltip
 * with its rating drawn as stars and its count. The tooltip is visual only;
 * each bar's accessible label already holds the rating and count. Arrow keys move between bars; tapping outside
 * or pressing Escape closes the tooltip.
 */
export function RatingHistogram({ distribution }: RatingHistogramProps) {
  const t = useTranslations("Book");
  const [active, setActive] = useState<number | null>(null);
  const [focusIndex, setFocusIndex] = useState(distribution.length - 1);
  const listRef = useRef<HTMLUListElement>(null);
  const lastPointer = useRef<string | null>(null);
  const max = Math.max(...distribution.map((d) => d.count));
  const last = distribution.length - 1;

  // Touch: a tap outside the chart closes the tooltip.
  useEffect(() => {
    if (active === null) return;
    function onPointerDown(event: PointerEvent) {
      if (!listRef.current?.contains(event.target as Node)) setActive(null);
    }
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [active]);

  function focusBar(index: number) {
    const buttons = listRef.current?.querySelectorAll("button");
    buttons?.[index]?.focus();
  }

  function onKeyDown(event: React.KeyboardEvent, index: number) {
    const next = {
      ArrowRight: Math.min(index + 1, last),
      ArrowUp: Math.min(index + 1, last),
      ArrowLeft: Math.max(index - 1, 0),
      ArrowDown: Math.max(index - 1, 0),
      Home: 0,
      End: last,
    }[event.key];
    if (next !== undefined) {
      event.preventDefault();
      focusBar(next);
    } else if (event.key === "Escape") {
      setActive(null);
    }
  }

  const current = active === null ? null : distribution[active];

  return (
    <div className="relative">
      <ul
        ref={listRef}
        aria-label={t("distributionLabel")}
        className="flex h-24 items-end gap-[3px]"
        onPointerLeave={(e) => e.pointerType === "mouse" && setActive(null)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setActive(null);
        }}
      >
        {distribution.map(({ rating, count }, i) => (
          <li key={rating} className="h-full flex-1">
            <button
              type="button"
              tabIndex={i === focusIndex ? 0 : -1}
              aria-label={t("distributionStep", { rating, count })}
              onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
              onPointerDown={(e) => (lastPointer.current = e.pointerType)}
              onClick={() => {
                // Mouse opens on hover; taps and Enter/Space toggle.
                const pointer = lastPointer.current;
                lastPointer.current = null;
                if (pointer === "mouse") return;
                setActive(active === i ? null : i);
              }}
              onFocus={(e) => {
                setFocusIndex(i);
                // Only keyboard focus opens here, so a tap is not undone by
                // its own click.
                if (e.currentTarget.matches(":focus-visible")) setActive(i);
              }}
              onKeyDown={(e) => onKeyDown(e, i)}
              className="group flex h-full w-full cursor-pointer flex-col justify-end rounded-t-sm outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"
            >
              <span
                className={cn(
                  "block min-h-[2px] w-full rounded-t-sm transition-colors",
                  active === null || active === i
                    ? "bg-highlight/80"
                    : "bg-highlight/35",
                  active === i && "bg-highlight",
                )}
                style={{ height: `${(count / max) * 100}%` }}
              />
            </button>
          </li>
        ))}
      </ul>
      {current && active !== null && (
        <div
          aria-hidden
          className={cn(
            "pointer-events-none absolute bottom-full z-10 mb-2 rounded-md border border-border bg-popover px-2.5 py-1.5 text-xs whitespace-nowrap text-popover-foreground shadow-lg",
            active < 2
              ? "translate-x-0"
              : active > last - 2
                ? "-translate-x-full"
                : "-translate-x-1/2",
          )}
          style={{
            left: `${((active + (active < 2 ? 0 : active > last - 2 ? 1 : 0.5)) / distribution.length) * 100}%`,
          }}
        >
          <StarIcons rating={current.rating} />
          <span className="mt-1 block text-muted-foreground">
            {t("ratingsCount", { count: current.count })}
          </span>
        </div>
      )}
    </div>
  );
}

/** Filled stars only, with a half star for .5 ratings. */
function StarIcons({ rating }: { rating: number }) {
  const full = Math.floor(rating);

  return (
    <span className="flex gap-0.5 text-highlight">
      {Array.from({ length: full }, (_, i) => (
        <Star key={i} className="size-4 fill-current" />
      ))}
      {rating > full && <StarHalf className="size-4 fill-current" />}
    </span>
  );
}
