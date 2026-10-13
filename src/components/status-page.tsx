import type { ReactNode } from "react";
import { container } from "@/lib/styles";
import { cn } from "@/lib/utils";

type StatusPageProps = {
  /** Large decorative marker, such as an error code. */
  marker: ReactNode;
  title: string;
  body: string;
  children?: ReactNode;
};

/** Centered message with a marquee-lit marker, used by the 404 and offline pages. */
export function StatusPage({ marker, title, body, children }: StatusPageProps) {
  return (
    <div
      className={cn(
        container,
        "relative flex flex-1 flex-col items-center justify-center py-20 text-center md:py-28",
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 mx-auto h-72 max-w-md -translate-y-1/2 rounded-full bg-highlight/15 blur-3xl"
      />
      <div
        aria-hidden
        className="flex h-24 items-center font-display text-[96px] leading-none font-extrabold tracking-[-0.05em] text-highlight md:h-40 md:text-[160px]"
      >
        {marker}
      </div>
      <h1 className="mt-4 font-display text-[32px] leading-[1] font-extrabold tracking-[-0.035em] text-balance md:text-[48px]">
        {title}
      </h1>
      <p className="mt-4 max-w-md text-lg text-muted-foreground">{body}</p>
      {children && (
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {children}
        </div>
      )}
    </div>
  );
}
