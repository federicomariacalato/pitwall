import { useQuery } from "@tanstack/react-query";
import { fetchConstructorStandings } from "../services/standingsServices";
import { seasonStaleTime } from "../utils/season";

export function useConstructorStandings(season: string) {
  return useQuery({
    queryKey: ["jolpica", "constructorStandings", season],
    queryFn: ({ signal }) => fetchConstructorStandings(season, signal),
    staleTime: () => seasonStaleTime(season, new Date()),
  });
}
