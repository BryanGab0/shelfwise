import { Target } from "lucide-react";
import { useFormatter, useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import { bigNumber, panel } from "./styles";

type GoalProgressProps = {
  done: number;
  goal: { year: number; target: number };
  /** The year is still running, so the months left are shown. */
  current: boolean;
  /** Whole months after the current one, for the pace line. */
  monthsLeft: number;
};

/** Progress toward the yearly reading goal. */
export function GoalProgress({
  done,
  goal,
  current,
  monthsLeft,
}: GoalProgressProps) {
  const t = useTranslations("YearInBooks");
  const format = useFormatter();
  const ratio = Math.min(done / goal.target, 1);
  const left = Math.max(goal.target - done, 0);

  return (
    <section aria-labelledby="goal-heading" className={panel}>
      <div className="flex items-baseline justify-between gap-4">
        <h3
          id="goal-heading"
          className="flex items-center gap-2 text-sm font-semibold"
        >
          <Target aria-hidden className="size-4 text-highlight" />
          {t("goalTitle", { year: goal.year })}
        </h3>
        <p className="text-sm font-semibold tabular-nums">
          {format.number(ratio, { style: "percent" })}
        </p>
      </div>
      <p className={cn(bigNumber, "mt-4 text-[56px] md:text-[72px]")}>
        {format.number(done)}
        <span className="text-[32px] text-muted-foreground md:text-[44px]">
          {" / "}
          {format.number(goal.target)}
        </span>
      </p>
      <p className="mt-2 text-sm text-muted-foreground">
        {t("goalBody", {
          period: current ? "current" : "past",
          done,
          target: goal.target,
        })}
      </p>
      <div
        role="progressbar"
        aria-label={t("goalLabel")}
        aria-valuemin={0}
        aria-valuemax={goal.target}
        aria-valuenow={Math.min(done, goal.target)}
        aria-valuetext={t("goalProgress", { done, target: goal.target })}
        className="mt-5 h-3 overflow-hidden rounded-full bg-muted"
      >
        <div
          className="h-full rounded-full bg-primary"
          style={{ width: `${ratio * 100}%` }}
        />
      </div>
      <p className="mt-3 text-sm font-medium">
        {t("goalLeft", { count: left })}
        {current && left > 0 && (
          <span className="text-muted-foreground">
            {" · "}
            {t("goalMonthsLeft", { count: monthsLeft })}
          </span>
        )}
      </p>
    </section>
  );
}
