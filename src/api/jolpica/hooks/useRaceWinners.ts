import { useQuery } from "@tanstack/react-query";
import { fetchRaceWinners } from "../services/resultsServices";
import { HOUR } from "@/lib/time";

export function useRaceWinners(season: string) {
  return useQuery({
    queryKey: ["jolpica", "raceWinners", season],
    queryFn: ({ signal }) => fetchRaceWinners(season, signal),
    staleTime: HOUR,
  });
}
