import type { CalendarFilter } from "@/api/jolpica/types/calendar.types";

type CalendarEmptyStateProps = {
  filter: CalendarFilter;
};

const messages: Record<CalendarFilter, { title: string; description: string }> = {
  all: {
    title: "No races scheduled",
    description: "The calendar for this season hasn't been published yet.",
  },
  completed: {
    title: "No races completed yet",
    description: "The first race of the season hasn't been run yet.",
  },
  upcoming: {
    title: "No upcoming races",
    description: "Every race of this season has been run. See you next season.",
  },
};

export function CalendarEmptyState({ filter }: CalendarEmptyStateProps) {
  const { title, description } = messages[filter];

  return (
    <div className="flex flex-col gap-1 rounded-xl border border-dashed border-border px-5 py-8 text-center">
      <p className="font-heading text-xl leading-tight font-bold tracking-wide uppercase">{title}</p>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  );
}
