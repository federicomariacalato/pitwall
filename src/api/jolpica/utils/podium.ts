import type { RaceResult } from "../types/results.types";

export function podium(results: RaceResult[]): RaceResult[] {
  return results.filter((result) => Number(result.position) <= 3);
}

export type PodiumStep = {
  position: string;
  results: RaceResult[];
};

const STEP_ORDER = ["2", "1", "3"];

export function podiumSteps(results: RaceResult[]): PodiumStep[] {
  const finishers = podium(results);
  return STEP_ORDER.map((position) => ({
    position,
    results: finishers.filter((result) => result.position === position),
  })).filter((step) => step.results.length > 0);
}
