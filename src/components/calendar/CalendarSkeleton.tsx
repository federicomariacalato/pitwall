import { cn } from "@/lib/utils";
import { raceGridClass } from "./raceGrid";

const ROWS = 8;

export function CalendarSkeleton() {
  return (
    <div role="status" aria-label="Loading calendar" className="flex flex-col gap-6 md:gap-7">
      <div className="flex gap-2">
        <div className="h-10 w-20 animate-pulse rounded-lg bg-secondary" />
        <div className="h-10 w-32 animate-pulse rounded-lg bg-secondary" />
        <div className="h-10 w-28 animate-pulse rounded-lg bg-secondary" />
      </div>
      <div className="lg:overflow-hidden lg:rounded-xl lg:border lg:border-border lg:bg-card">
        <div className={cn("hidden h-10 bg-secondary", raceGridClass)} />
        <div className="grid gap-2.5 md:grid-cols-2 md:gap-4 lg:grid-cols-1 lg:gap-0 lg:divide-y lg:divide-border">
          {Array.from({ length: ROWS }, (_, index) => (
            <div
              key={index}
              className={cn(
                "flex flex-col gap-2 rounded-xl border border-border bg-card px-4 py-3.5 lg:gap-4 lg:rounded-none lg:border-0 lg:bg-transparent lg:py-4",
                raceGridClass,
              )}
            >
              <div className="h-3 w-16 animate-pulse rounded bg-secondary lg:h-6 lg:w-6" />
              <div className="flex flex-col gap-2">
                <div className="h-5 w-48 max-w-full animate-pulse rounded bg-secondary" />
                <div className="h-3 w-64 max-w-full animate-pulse rounded bg-secondary" />
              </div>
              <div className="h-4 w-28 animate-pulse rounded bg-secondary lg:w-20" />
              <div className="h-4 w-12 animate-pulse rounded bg-secondary max-lg:hidden" />
              <div className="max-lg:hidden" />
              <div className="h-4 w-36 animate-pulse rounded bg-secondary" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
