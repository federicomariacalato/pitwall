import { useQuery } from "@tanstack/react-query";
import { fetchLastRace } from "../services/resultsServices";
import { HOUR } from "@/lib/time";

export function useLastRace(season: string) {
  return useQuery({
    queryKey: ["jolpica", "lastRace", season],
    queryFn: ({ signal }) => fetchLastRace(season, signal),
    staleTime: HOUR,
  });
}
