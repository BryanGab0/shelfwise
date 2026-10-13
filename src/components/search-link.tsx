"use client";

import { Search } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect } from "react";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { SEARCH_INPUT_ID } from "@/components/search/search-view";
import { focusRing } from "@/lib/styles";
import { cn } from "@/lib/utils";

/** Header magnifier. It opens /search, and "/" does the same on desktop. */
export function SearchLink() {
  const t = useTranslations("Common");
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 768px)");

    function onKeyDown(e: KeyboardEvent) {
      if (e.key !== "/" || e.ctrlKey || e.metaKey || e.altKey) return;
      if (!desktop.matches) return;
      const target = e.target as HTMLElement | null;
      if (
        target?.closest("input, textarea, select, [contenteditable='true']")
      ) {
        return;
      }
      e.preventDefault();
      if (pathname === "/search") {
        document.getElementById(SEARCH_INPUT_ID)?.focus();
      } else {
        router.push("/search");
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [pathname, router]);

  return (
    <Link
      href="/search"
      aria-label={t("search")}
      aria-keyshortcuts="/"
      aria-current={pathname === "/search" ? "page" : undefined}
      className={cn(
        "inline-flex size-10 items-center justify-center rounded-full hover:bg-muted",
        focusRing,
      )}
    >
      <Search aria-hidden className="size-5" />
    </Link>
  );
}
