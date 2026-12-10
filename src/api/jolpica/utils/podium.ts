import type { RaceResult } from "../types/results.types";

export function podium(results: RaceResult[]): RaceResult[] {
  return results.filter((result) => Number(result.position) <= 3);
}
