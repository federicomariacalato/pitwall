import type { CalendarSummary } from "@/api/jolpica/utils/calendarSummary";

type CalendarHeaderProps = {
  season?: string;
  summary?: CalendarSummary;
  isLoading?: boolean;
};

export function CalendarHeader({ season, summary, isLoading = false }: CalendarHeaderProps) {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-6">
      <div className="flex flex-col gap-1.5">
        {isLoading && <div aria-hidden="true" className="h-[15px] w-24 animate-pulse rounded bg-secondary" />}
        {season && (
          <p className="font-heading text-xs font-semibold tracking-[0.2em] text-primary uppercase">
            Season {season}
          </p>
        )}
        <h1 className="font-heading text-4xl leading-none font-bold tracking-wide uppercase md:text-6xl">
          Calendar
        </h1>
      </div>
      {isLoading && (
        <div aria-hidden="true" className="flex w-full flex-col gap-2 md:w-80">
          <div className="h-5 animate-pulse rounded bg-secondary" />
          <div className="h-2 rounded bg-secondary" />
        </div>
      )}
      {summary && (
        <div className="flex w-full flex-col gap-2 md:w-80">
          <div className="flex justify-between gap-4 text-sm text-muted-foreground">
            <span>
              {summary.completed} of {summary.total} races completed
            </span>
            <span>
              {summary.sprints} sprint {summary.sprints === 1 ? "weekend" : "weekends"}
            </span>
          </div>
          <progress
            value={summary.completed}
            max={summary.total || 1}
            aria-label="Races completed"
            className="h-2 w-full appearance-none overflow-hidden rounded bg-secondary [&::-moz-progress-bar]:bg-primary [&::-webkit-progress-bar]:bg-secondary [&::-webkit-progress-value]:bg-primary"
          />
        </div>
      )}
    </div>
  );
}
