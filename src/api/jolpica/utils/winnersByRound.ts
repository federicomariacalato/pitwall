import type { RaceResult, RaceWithResults } from "../types/results.types";

export function winnersByRound(races: RaceWithResults[]): Map<string, RaceResult> {
  const winners = new Map<string, RaceResult>();

  for (const race of races) {
    const winner = race.Results[0];
    if (winner) winners.set(race.round, winner);
  }

  return winners;
}
