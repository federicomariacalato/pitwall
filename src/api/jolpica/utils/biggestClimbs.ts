import type { RaceResult } from "../types/results.types";
import { positionsGained } from "./positionsGained";

export type Climb = {
  result: RaceResult;
  gained: number;
};

export function biggestClimbs(results: RaceResult[], count: number): Climb[] {
  return results
    .flatMap((result) => {
      const gained = positionsGained(result);
      return gained !== undefined && gained > 0 ? [{ result, gained }] : [];
    })
    .sort((a, b) => b.gained - a.gained || Number(a.result.position) - Number(b.result.position))
    .slice(0, count);
}
