import type { RaceResult } from "../types/results.types";

export function raceWinners(results: RaceResult[]): RaceResult[] {
  return results.filter((result) => result.position === "1");
}

export function uniqueDrivers(results: RaceResult[]): RaceResult[] {
  const seen = new Set<string>();
  return results.filter((result) => {
    if (seen.has(result.Driver.driverId)) return false;
    seen.add(result.Driver.driverId);
    return true;
  });
}

export function joinUnique(values: string[]): string {
  return [...new Set(values)].join(" / ");
}
