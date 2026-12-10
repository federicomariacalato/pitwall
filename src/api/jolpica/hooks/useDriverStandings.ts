import { useQuery } from "@tanstack/react-query";
import { fetchDriverStandings } from "../services/standingsServices";
import { seasonStaleTime } from "../utils/season";

export function useDriverStandings(season: string) {
  return useQuery({
    queryKey: ["jolpica", "driverStandings", season],
    queryFn: ({ signal }) => fetchDriverStandings(season, signal),
    staleTime: () => seasonStaleTime(season, new Date()),
  });
}
