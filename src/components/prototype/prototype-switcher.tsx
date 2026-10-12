import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

const directions = [
  { number: 1, key: "marquee" },
  { number: 2, key: "zine" },
  { number: 3, key: "readingRoom" },
] as const;

/** Floating pill for jumping between design directions. */
export function PrototypeSwitcher({ current }: { current: 1 | 2 | 3 }) {
  const t = useTranslations("Prototype");

  return (
    <nav
      aria-label={t("switcher.label")}
      className="fixed inset-x-0 bottom-[max(1rem,env(safe-area-inset-bottom))] z-50 flex justify-center px-4 font-sans"
    >
      <ul className="flex gap-1 rounded-full bg-neutral-950/90 p-1 text-sm text-white shadow-lg ring-1 ring-white/15 backdrop-blur">
        {directions.map(({ number, key }) => (
          <li key={number}>
            <Link
              href={`/prototype/${number}`}
              aria-current={number === current ? "page" : undefined}
              aria-label={t("switcher.option", {
                number,
                name: t(`${key}.name`),
              })}
              className={cn(
                "flex h-9 min-w-9 items-center justify-center gap-2 rounded-full px-3 font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",
                number === current
                  ? "bg-white text-neutral-950"
                  : "hover:bg-white/15",
              )}
            >
              <span aria-hidden className="tabular-nums">
                {number}
              </span>
              <span aria-hidden className="hidden sm:inline">
                {t(`${key}.name`)}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
