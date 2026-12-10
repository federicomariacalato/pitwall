import { useQuery, useQueryClient } from "@tanstack/react-query";
import { fetchRaceResults } from "../services/resultsServices";
import { LAST_ROUND } from "../utils/round";
import { seasonStaleTime } from "../utils/season";

function raceResultsKey(season: string, round: string | undefined) {
  return ["jolpica", "raceResults", season, round];
}

export function useRaceResults(season: string, round: string | undefined) {
  const queryClient = useQueryClient();

  return useQuery({
    queryKey: raceResultsKey(season, round),
    queryFn: async ({ signal }) => {
      const race = await fetchRaceResults(season, round ?? "", signal);
      if (round === LAST_ROUND && race) queryClient.setQueryData(raceResultsKey(season, race.round), race);
      return race;
    },
    enabled: round !== undefined,
    staleTime: () => seasonStaleTime(season, new Date()),
  });
}
