import { useQuery } from "@tanstack/react-query";
import { fetchWeather } from "../services/raceServices";

export function useWeather(sessionKey: number | undefined, staleTime: number) {
  return useQuery({
    queryKey: ["openf1", "weather", sessionKey],
    queryFn: ({ signal }) => fetchWeather(sessionKey ?? 0, signal),
    enabled: sessionKey !== undefined,
    staleTime,
  });
}
