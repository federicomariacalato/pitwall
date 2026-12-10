import { useQuery } from "@tanstack/react-query";
import { fetchConstructorStandings } from "../services/standingsServices";
import { HOUR } from "@/lib/time";

export function useConstructorStandings(season: string) {
  return useQuery({
    queryKey: ["jolpica", "constructorStandings", season],
    queryFn: ({ signal }) => fetchConstructorStandings(season, signal),
    staleTime: HOUR,
  });
}
