import { useQuery } from "@tanstack/react-query";
import { fetchStints } from "../services/raceServices";

export function useStints(sessionKey: number | undefined, staleTime: number) {
  return useQuery({
    queryKey: ["openf1", "stints", sessionKey],
    queryFn: ({ signal }) => fetchStints(sessionKey ?? 0, signal),
    enabled: sessionKey !== undefined,
    staleTime,
  });
}
