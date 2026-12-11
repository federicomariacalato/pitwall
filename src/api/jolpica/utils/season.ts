import { HOUR } from "@/lib/time";

export const CURRENT_SEASON = "current";
export const SEASON_PARAM = "season";

export const FIRST_SEASON = 1950;

export function isValidSeason(value: string, now: Date): boolean {
  if (!/^\d{4}$/.test(value)) return false;
  const year = Number(value);
  return year >= FIRST_SEASON && year <= now.getUTCFullYear();
}

export function parseSeason(value: string | null, now: Date): string {
  if (!value || !isValidSeason(value, now)) return CURRENT_SEASON;
  return Number(value) === now.getUTCFullYear() ? CURRENT_SEASON : value;
}

export function withSeason(params: URLSearchParams, season: string): URLSearchParams {
  const next = new URLSearchParams(params);
  if (season === CURRENT_SEASON) next.delete(SEASON_PARAM);
  else next.set(SEASON_PARAM, season);
  return next;
}

export function previousSeason(now: Date): string {
  return String(now.getUTCFullYear() - 1);
}

export function isPastSeason(season: string, now: Date): boolean {
  return season !== CURRENT_SEASON && Number(season) < now.getUTCFullYear();
}

export function seasonStaleTime(season: string, now: Date): number {
  return isPastSeason(season, now) ? Infinity : HOUR;
}

export function seasonPath(path: string, season: string): string {
  return season === CURRENT_SEASON ? path : `${path}?${SEASON_PARAM}=${season}`;
}

export const CONSTRUCTORS_FIRST_SEASON = 1958;

export function hasConstructorsChampionship(season: string): boolean {
  return season === CURRENT_SEASON || Number(season) >= CONSTRUCTORS_FIRST_SEASON;
}
