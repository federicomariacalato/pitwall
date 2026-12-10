import { useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import { parseSeason, SEASON_PARAM, withSeason } from "@/api/jolpica/utils/season";

export function useSeason() {
  const [searchParams, setSearchParams] = useSearchParams();
  const season = parseSeason(searchParams.get(SEASON_PARAM));

  const setSeason = useCallback(
    (next: string) => setSearchParams((params) => withSeason(params, next)),
    [setSearchParams],
  );

  return { season, setSeason };
}
