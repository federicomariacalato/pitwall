import { useQuery } from "@tanstack/react-query";
import { fetchRaceResults } from "../services/resultsServices";
import { seasonStaleTime } from "../utils/season";

export function useRaceResults(season: string, round: string | undefined) {
  return useQuery({
    queryKey: ["jolpica", "raceResults", season, round],
    queryFn: ({ signal }) => fetchRaceResults(season, round ?? "", signal),
    enabled: round !== undefined,
    staleTime: () => seasonStaleTime(season, new Date()),
  });
}
