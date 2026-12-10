import { useQuery } from "@tanstack/react-query";
import { fetchPositions } from "../services/raceServices";

export function usePositions(sessionKey: number | undefined, staleTime: number) {
  return useQuery({
    queryKey: ["openf1", "positions", sessionKey],
    queryFn: ({ signal }) => fetchPositions(sessionKey ?? 0, signal),
    enabled: sessionKey !== undefined,
    staleTime,
  });
}
