"use client";

import { Search, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { BookGrid } from "@/components/listing/book-grid";
import { searchBooks, searchUsers } from "@/lib/search";
import { container, focusRing } from "@/lib/styles";
import { cn } from "@/lib/utils";
import { ReaderList } from "./reader-list";
import { SearchSuggestions } from "./search-suggestions";

export const SEARCH_INPUT_ID = "search-input";

/**
 * Search field and results. The query lives in the URL (`?q=`) so a search can
 * be shared and survives going back. Results are filtered on the client while
 * the person types, using the mock catalog.
 */
export function SearchView() {
  const t = useTranslations("Search");
  const searchParams = useSearchParams();
  const urlQuery = searchParams.get("q") ?? "";
  const [query, setQuery] = useState(urlQuery);
  const inputRef = useRef<HTMLInputElement>(null);

  // The field is ready to type in when the page opens.
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // Follow the URL when it changes from outside (back/forward navigation).
  const [syncedUrlQuery, setSyncedUrlQuery] = useState(urlQuery);
  if (syncedUrlQuery !== urlQuery) {
    setSyncedUrlQuery(urlQuery);
    setQuery(urlQuery);
  }

  function update(value: string) {
    setQuery(value);
    const url = new URL(window.location.href);
    if (value.trim()) url.searchParams.set("q", value);
    else url.searchParams.delete("q");
    // A string, not the URL object: the service worker provider forwards this
    // argument with postMessage, which cannot clone a URL.
    window.history.replaceState(null, "", url.href);
  }

  const term = query.trim();
  const foundBooks = searchBooks(term);
  const foundUsers = searchUsers(term);
  const hasResults = foundBooks.length > 0 || foundUsers.length > 0;

  let status = "";
  if (term) {
    status = hasResults
      ? t("status", { books: foundBooks.length, readers: foundUsers.length })
      : t("statusEmpty", { query: term });
  }

  return (
    <div className={cn(container, "pb-8")}>
      <form
        role="search"
        onSubmit={(e) => e.preventDefault()}
        className="relative"
      >
        <label htmlFor={SEARCH_INPUT_ID} className="sr-only">
          {t("label")}
        </label>
        <Search
          aria-hidden
          className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-muted-foreground"
        />
        <input
          ref={inputRef}
          id={SEARCH_INPUT_ID}
          type="search"
          name="q"
          value={query}
          onChange={(e) => update(e.target.value)}
          placeholder={t("placeholder")}
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          enterKeyHint="search"
          aria-keyshortcuts="/"
          className={cn(
            "h-14 w-full rounded-full border border-border bg-card pr-12 pl-12 text-base placeholder:text-muted-foreground [&::-webkit-search-cancel-button]:hidden",
            focusRing,
          )}
        />
        {query && (
          <button
            type="button"
            aria-label={t("clear")}
            onClick={() => {
              update("");
              inputRef.current?.focus();
            }}
            className={cn(
              "absolute top-1/2 right-2 inline-flex size-10 -translate-y-1/2 items-center justify-center rounded-full hover:bg-muted",
              focusRing,
            )}
          >
            <X aria-hidden className="size-5" />
          </button>
        )}
      </form>

      <p role="status" className="sr-only">
        {status}
      </p>

      {!term && <SearchSuggestions heading={t("popularTitle")} />}

      {term && !hasResults && (
        <div className="mt-10 text-center">
          <h2 className="font-display text-[28px] leading-tight font-bold tracking-[-0.025em] text-balance">
            {t("emptyTitle", { query: term })}
          </h2>
          <p className="mx-auto mt-2 max-w-md text-muted-foreground">
            {t("emptyBody")}
          </p>
          <SearchSuggestions
            heading={t("emptySuggestions")}
            className="text-left"
          />
        </div>
      )}

      {foundBooks.length > 0 && (
        <section aria-labelledby="search-books" className="mt-10">
          <h2
            id="search-books"
            className="mb-6 font-display text-[28px] leading-tight font-bold tracking-[-0.025em]"
          >
            {t("booksTitle")}{" "}
            <span className="text-base font-medium text-muted-foreground tabular-nums">
              {foundBooks.length}
            </span>
          </h2>
          <BookGrid books={foundBooks} />
        </section>
      )}

      {foundUsers.length > 0 && (
        <section aria-labelledby="search-readers" className="mt-14">
          <h2
            id="search-readers"
            className="mb-6 font-display text-[28px] leading-tight font-bold tracking-[-0.025em]"
          >
            {t("readersTitle")}{" "}
            <span className="text-base font-medium text-muted-foreground tabular-nums">
              {foundUsers.length}
            </span>
          </h2>
          <ReaderList users={foundUsers} />
        </section>
      )}
    </div>
  );
}
