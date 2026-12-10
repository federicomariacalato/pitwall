import { useQuery } from "@tanstack/react-query";
import { fetchLastRace } from "../services/resultsServices";
import { seasonStaleTime } from "../utils/season";

export function useLastRace(season: string) {
  return useQuery({
    queryKey: ["jolpica", "lastRace", season],
    queryFn: ({ signal }) => fetchLastRace(season, signal),
    staleTime: () => seasonStaleTime(season, new Date()),
  });
}
