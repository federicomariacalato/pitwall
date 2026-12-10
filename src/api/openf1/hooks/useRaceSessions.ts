import { useQuery } from "@tanstack/react-query";
import { seasonStaleTime } from "@/api/jolpica/utils/season";
import { fetchRaceSessions } from "../services/raceServices";

export function useRaceSessions(year: string, enabled: boolean) {
  return useQuery({
    queryKey: ["openf1", "raceSessions", year],
    queryFn: ({ signal }) => fetchRaceSessions(year, signal),
    staleTime: () => seasonStaleTime(year, new Date()),
    enabled,
  });
}
