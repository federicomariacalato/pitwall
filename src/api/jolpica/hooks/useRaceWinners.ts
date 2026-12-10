import { useQuery } from "@tanstack/react-query";
import { fetchRaceWinners } from "../services/resultsServices";
import { seasonStaleTime } from "../utils/season";

export function useRaceWinners(season: string) {
  return useQuery({
    queryKey: ["jolpica", "raceWinners", season],
    queryFn: ({ signal }) => fetchRaceWinners(season, signal),
    staleTime: () => seasonStaleTime(season, new Date()),
  });
}
