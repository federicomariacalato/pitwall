import type { CalendarFilter } from "@/api/jolpica/types/calendar.types";
import type { CalendarSummary } from "@/api/jolpica/utils/calendarSummary";

type CalendarFilterTabsProps = {
  value: CalendarFilter;
  summary: CalendarSummary;
  onChange: (filter: CalendarFilter) => void;
};

const options: { filter: CalendarFilter; label: string; count: keyof CalendarSummary }[] = [
  { filter: "all", label: "All", count: "total" },
  { filter: "completed", label: "Completed", count: "completed" },
  { filter: "upcoming", label: "Upcoming", count: "upcoming" },
];

export function CalendarFilterTabs({ value, summary, onChange }: CalendarFilterTabsProps) {
  return (
    <div role="group" aria-label="Filter races" className="flex flex-wrap gap-2">
      {options.map(({ filter, label, count }) => (
        <button
          key={filter}
          type="button"
          aria-pressed={value === filter}
          onClick={() => onChange(filter)}
          className="min-h-10 rounded-lg bg-secondary px-4 text-sm font-medium transition-colors outline-none hover:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)] focus-visible:ring-3 focus-visible:ring-ring/50 aria-pressed:bg-primary aria-pressed:font-semibold aria-pressed:text-primary-foreground"
        >
          {label} · {summary[count]}
        </button>
      ))}
    </div>
  );
}
