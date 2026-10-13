"use client";

import { useFormatter, useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import type { YearInBooks } from "@/lib/year-in-books";
import { panel } from "./styles";

type MonthChartProps = {
  months: YearInBooks["months"];
  year: number;
};

/**
 * Books finished per month. Hovering, tapping or focusing a bar shows its
 * count; each bar's accessible label already holds it. Arrow keys, Home and
 * End move between months. Months still ahead are dashed outlines.
 */
export function MonthChart({ months, year }: MonthChartProps) {
  const t = useTranslations("YearInBooks");
  const tc = useTranslations("Common");
  const format = useFormatter();
  const [active, setActive] = useState<number | null>(null);
  const [focusIndex, setFocusIndex] = useState(0);
  const listRef = useRef<HTMLUListElement>(null);
  const lastPointer = useRef<string | null>(null);
  const max = Math.max(...months.map((m) => m.count), 1);
  const last = months.length - 1;
  const busiest = months.reduce((a, b) => (b.count > a.count ? b : a));

  function monthName(month: number, style: "long" | "short") {
    return format.dateTime(new Date(Date.UTC(year, month, 1)), {
      month: style,
      timeZone: "UTC",
    });
  }

  useEffect(() => {
    if (active === null) return;
    function onPointerDown(event: PointerEvent) {
      if (!listRef.current?.contains(event.target as Node)) setActive(null);
    }
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [active]);

  function onKeyDown(event: React.KeyboardEvent, index: number) {
    const next = {
      ArrowRight: Math.min(index + 1, last),
      ArrowLeft: Math.max(index - 1, 0),
      Home: 0,
      End: last,
    }[event.key];
    if (next !== undefined) {
      event.preventDefault();
      listRef.current?.querySelectorAll("button")[next]?.focus();
    } else if (event.key === "Escape") {
      setActive(null);
    }
  }

  return (
    <div className={panel}>
      <div className="relative">
        <ul
          ref={listRef}
          aria-label={t("monthsLabel", { year })}
          className="flex h-44 items-end gap-1 md:h-56 md:gap-3"
          onPointerLeave={(e) => e.pointerType === "mouse" && setActive(null)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) setActive(null);
          }}
        >
          {months.map(({ month, count, upcoming }, i) => (
            <li key={month} className="relative flex h-full flex-1 flex-col">
              {active === i && (
                <span
                  aria-hidden
                  className={cn(
                    "pointer-events-none absolute bottom-full z-10 mb-1 rounded-md border border-border bg-popover px-2.5 py-1.5 text-xs whitespace-nowrap text-popover-foreground shadow-lg",
                    i < 2
                      ? "left-0"
                      : i > last - 2
                        ? "right-0"
                        : "left-1/2 -translate-x-1/2",
                  )}
                >
                  <span className="font-semibold">
                    {monthName(month, "long")}
                  </span>
                  <span className="block text-muted-foreground">
                    {upcoming ? t("upcoming") : tc("bookCount", { count })}
                  </span>
                </span>
              )}
              <button
                type="button"
                tabIndex={i === focusIndex ? 0 : -1}
                aria-label={
                  upcoming
                    ? t("monthUpcoming", { month: monthName(month, "long") })
                    : t("monthBar", { month: monthName(month, "long"), count })
                }
                onPointerEnter={(e) =>
                  e.pointerType === "mouse" && setActive(i)
                }
                onPointerDown={(e) => (lastPointer.current = e.pointerType)}
                onClick={() => {
                  const pointer = lastPointer.current;
                  lastPointer.current = null;
                  if (pointer === "mouse") return;
                  setActive(active === i ? null : i);
                }}
                onFocus={(e) => {
                  setFocusIndex(i);
                  if (e.currentTarget.matches(":focus-visible")) setActive(i);
                }}
                onKeyDown={(e) => onKeyDown(e, i)}
                className="group flex w-full flex-1 cursor-pointer flex-col justify-end rounded-t-sm border-b border-border outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"
              >
                {upcoming ? (
                  <span className="block h-full w-full rounded-t-[4px] border-2 border-b-0 border-dashed border-border" />
                ) : (
                  <span
                    className={cn(
                      "block min-h-[3px] w-full rounded-t-[4px] transition-colors",
                      active === null || active === i
                        ? "bg-primary"
                        : "bg-primary/40",
                    )}
                    style={{ height: `${(count / max) * 100}%` }}
                  />
                )}
              </button>
              <span
                aria-hidden
                className={cn(
                  "mt-2 text-center text-[11px] text-muted-foreground md:text-xs",
                  month === busiest.month &&
                    busiest.count > 0 &&
                    "font-semibold text-foreground",
                )}
              >
                {monthName(month, "short").slice(0, 3)}
              </span>
            </li>
          ))}
        </ul>
      </div>
      {busiest.count > 0 && (
        <p className="mt-5 text-sm">
          {t("busiestMonth", {
            month: monthName(busiest.month, "long"),
            count: busiest.count,
          })}
        </p>
      )}
    </div>
  );
}
