import type { RaceResult, RaceWithResults } from "../types/results.types";
import { raceWinners } from "./sharedDrives";

export function winnersByRound(races: RaceWithResults[]): Map<string, RaceResult[]> {
  const winners = new Map<string, RaceResult[]>();

  for (const race of races) {
    const shared = raceWinners(race.Results);
    if (shared.length > 0) winners.set(race.round, shared);
  }

  return winners;
}
