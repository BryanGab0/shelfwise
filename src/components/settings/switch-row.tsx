"use client";

import { useId } from "react";
import { focusRing } from "@/lib/styles";
import { cn } from "@/lib/utils";

type SwitchRowProps = {
  label: string;
  description: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
};

/** Label and description on the left, an on/off switch on the right. */
export function SwitchRow({
  label,
  description,
  checked,
  onChange,
}: SwitchRowProps) {
  const id = useId();

  return (
    <div className="flex items-start justify-between gap-4">
      <div className="min-w-0">
        <p id={`${id}-label`} className="font-semibold">
          {label}
        </p>
        <p id={`${id}-hint`} className="mt-1 text-sm text-muted-foreground">
          {description}
        </p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-labelledby={`${id}-label`}
        aria-describedby={`${id}-hint`}
        onClick={() => onChange(!checked)}
        className={cn(
          "relative mt-0.5 inline-flex h-7 w-12 shrink-0 items-center rounded-full border border-border bg-muted transition-colors aria-checked:border-primary aria-checked:bg-primary",
          focusRing,
        )}
      >
        <span
          aria-hidden
          className="absolute left-0.5 size-5 rounded-full bg-foreground transition-transform in-aria-checked:translate-x-5 in-aria-checked:bg-primary-foreground motion-reduce:transition-none"
        />
      </button>
    </div>
  );
}
