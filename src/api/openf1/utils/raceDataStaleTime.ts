import { DAY, MINUTE } from "@/lib/time";

export const FRESH_RACE_STALE_TIME = 10 * MINUTE;

export function raceDataStaleTime(raceStart: Date, now: Date): number {
  return now.getTime() - raceStart.getTime() > DAY ? Infinity : FRESH_RACE_STALE_TIME;
}
