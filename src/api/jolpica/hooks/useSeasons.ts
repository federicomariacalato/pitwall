import { useQuery } from "@tanstack/react-query";
import { fetchSeasons } from "../services/seasonsServices";
import { DAY } from "@/lib/time";

export function useSeasons(enabled = true) {
  return useQuery({
    queryKey: ["jolpica", "seasons"],
    queryFn: ({ signal }) => fetchSeasons(signal),
    staleTime: DAY,
    enabled,
  });
}
