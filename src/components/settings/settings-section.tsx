import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SettingsSectionProps = {
  id: string;
  title: string;
  hint?: string;
  danger?: boolean;
  children: ReactNode;
};

/** Titled card for one group of settings. The `id` is also the jump-link target. */
export function SettingsSection({
  id,
  title,
  hint,
  danger,
  children,
}: SettingsSectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn(
        "scroll-mt-24 rounded-2xl border bg-card p-5 md:p-8",
        danger ? "border-destructive/50" : "border-border",
      )}
    >
      <h2
        id={`${id}-title`}
        className="font-display text-[24px] leading-tight font-bold tracking-[-0.025em] md:text-[28px]"
      >
        {title}
      </h2>
      {hint && <p className="mt-1 text-muted-foreground">{hint}</p>}
      <div className="mt-6 space-y-6">{children}</div>
    </section>
  );
}

/** Live region that confirms a simulated save. Always rendered so it is announced. */
export function SaveStatus({ message }: { message: string }) {
  return (
    <p role="status" className="text-sm font-medium text-muted-foreground">
      {message}
    </p>
  );
}
