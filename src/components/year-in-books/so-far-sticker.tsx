import { cn } from "@/lib/utils";

/**
 * Tilted gold sticker for the year in progress, a nod to the Zine direction.
 * It uses the darker gold so its small text keeps 4.5:1 in the light theme.
 */
export function SoFarSticker({
  label,
  className,
}: {
  label: string;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-block -rotate-6 rounded-full bg-highlight-text px-3 py-1 font-display font-extrabold tracking-[-0.02em] text-highlight-foreground shadow-[0_6px_16px_-8px_var(--color-highlight)]",
        className,
      )}
    >
      {label}
    </span>
  );
}
