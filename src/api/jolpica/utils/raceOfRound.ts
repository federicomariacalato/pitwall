import type { Race } from "../types/race.types";

export function raceOfRound(races: Race[], round?: string): Race | undefined {
  if (!round) return undefined;
  return races.find((race) => race.round === round);
}
