import { useQuery } from "@tanstack/react-query";
import { fetchLaps } from "../services/raceServices";

export function useLaps(sessionKey: number | undefined, staleTime: number) {
  return useQuery({
    queryKey: ["openf1", "laps", sessionKey],
    queryFn: ({ signal }) => fetchLaps(sessionKey ?? 0, signal),
    enabled: sessionKey !== undefined,
    staleTime,
  });
}
