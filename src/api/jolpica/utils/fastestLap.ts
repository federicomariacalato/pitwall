import type { RaceResult } from "../types/results.types";

export function fastestLap(results: RaceResult[]): RaceResult | undefined {
  return results.find((result) => result.FastestLap?.rank === "1");
}
