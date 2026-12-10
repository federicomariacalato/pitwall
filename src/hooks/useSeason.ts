import { useCallback, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  isValidSeason,
  parseSeason,
  SEASON_PARAM,
  seasonPath,
  withSeason,
} from "@/api/jolpica/utils/season";

export function useSeason() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [now] = useState(() => new Date());
  const param = searchParams.get(SEASON_PARAM);
  const season = parseSeason(param, now);
  const isInvalid = param !== null && !isValidSeason(param, now);

  const setSeason = useCallback(
    (next: string) => setSearchParams((params) => withSeason(params, next)),
    [setSearchParams],
  );

  const pathFor = useCallback((path: string) => seasonPath(path, season), [season]);

  return { season, setSeason, pathFor, isInvalid };
}
