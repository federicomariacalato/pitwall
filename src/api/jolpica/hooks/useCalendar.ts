import { useQuery } from "@tanstack/react-query";
import { fetchCalendar } from "../services/calendarServices";
import { seasonStaleTime } from "../utils/season";

export function useCalendar(season: string) {
  return useQuery({
    queryKey: ["jolpica", "calendar", season],
    queryFn: ({ signal }) => fetchCalendar(season, signal),
    staleTime: () => seasonStaleTime(season, new Date()),
  });
}
