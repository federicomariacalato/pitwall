import type { CalendarFilter } from "../types/calendar.types";

export const FILTER_PARAM = "filter";

const filters: CalendarFilter[] = ["all", "completed", "upcoming"];

export function parseCalendarFilter(value: string | null): CalendarFilter {
  return filters.find((filter) => filter === value) ?? "all";
}

export function withCalendarFilter(params: URLSearchParams, filter: CalendarFilter): URLSearchParams {
  const next = new URLSearchParams(params);
  if (filter === "all") next.delete(FILTER_PARAM);
  else next.set(FILTER_PARAM, filter);
  return next;
}
