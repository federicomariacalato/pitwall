import { useQuery } from "@tanstack/react-query";
import { fetchDriverStandings } from "../services/standingsServices";
import { HOUR } from "@/lib/time";

export function useDriverStandings(season: string) {
  return useQuery({
    queryKey: ["jolpica", "driverStandings", season],
    queryFn: ({ signal }) => fetchDriverStandings(season, signal),
    staleTime: HOUR,
  });
}
