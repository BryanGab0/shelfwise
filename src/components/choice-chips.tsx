import { Check } from "lucide-react";
import { focusRing } from "@/lib/styles";
import { cn } from "@/lib/utils";

export function toggle<T>(list: T[], item: T) {
  return list.includes(item) ? list.filter((i) => i !== item) : [...list, item];
}

export function ChoiceChips({
  labelledBy,
  options,
  selected,
  onToggle,
}: {
  labelledBy: string;
  options: { value: string; label: string }[];
  selected: string[];
  onToggle: (value: string) => void;
}) {
  return (
    <ul aria-labelledby={labelledBy} className="flex flex-wrap gap-2">
      {options.map(({ value, label }) => {
        const on = selected.includes(value);
        return (
          <li key={value}>
            <button
              type="button"
              aria-pressed={on}
              onClick={() => onToggle(value)}
              className={cn(
                "inline-flex h-11 items-center gap-2 rounded-full border border-border px-5 font-medium hover:border-primary hover:bg-muted aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground",
                focusRing,
              )}
            >
              {on && <Check aria-hidden className="-ml-1 size-4" />}
              {label}
            </button>
          </li>
        );
      })}
    </ul>
  );
}
