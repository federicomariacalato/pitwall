import type { RaceResult } from "../types/results.types";
import { isClassified } from "./raceOutcome";

export const PIT_LANE_GRID = "0";

export function positionsGained(result: RaceResult): number | undefined {
  if (result.grid === PIT_LANE_GRID || !isClassified(result)) return undefined;
  return Number(result.grid) - Number(result.position);
}
