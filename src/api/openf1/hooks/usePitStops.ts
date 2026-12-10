import { useQuery } from "@tanstack/react-query";
import { fetchPitStops } from "../services/raceServices";

export function usePitStops(sessionKey: number | undefined, staleTime: number) {
  return useQuery({
    queryKey: ["openf1", "pitStops", sessionKey],
    queryFn: ({ signal }) => fetchPitStops(sessionKey ?? 0, signal),
    enabled: sessionKey !== undefined,
    staleTime,
  });
}
