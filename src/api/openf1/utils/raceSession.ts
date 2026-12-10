import type { Session } from "../types/openf1.types";

export const OPENF1_FIRST_SEASON = 2023;

export function hasOpenF1Data(season: string): boolean {
  return Number(season) >= OPENF1_FIRST_SEASON;
}

export function findRaceSessionKey(sessions: Session[], raceDate: string): number | undefined {
  return sessions.find(
    (session) => !session.is_cancelled && session.date_start.slice(0, 10) === raceDate,
  )?.session_key;
}
